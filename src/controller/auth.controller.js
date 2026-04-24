const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const { Op }   = require('sequelize');
const { User, Booking } = require('../database/index');
const emailSvc = require('../services/email.service');
const { normalizeDistrict, nearbyDistricts } = require('../utils/location');

const genToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
const genCode  = () => Math.floor(100000 + Math.random() * 900000).toString();

// POST /api/auth/register
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role, location } = req.body;
    if (!name || !email || !password || !role)
      return res.status(400).json({ error: 'All fields required' });
    if (role === 'employer' && !location) {
      return res.status(400).json({ error: 'Location is required for employer accounts' });
    }

    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(409).json({ error: 'Email already registered' });

    const hash = await bcrypt.hash(password, 10);
    const code  = genCode();
    const normalizedLocation = normalizeDistrict(location) || (location || null);
    const user  = await User.create({
      name, email, password: hash, role,
      location: normalizedLocation,
      verify_code: code,
      verify_expires: new Date(Date.now() + 15 * 60 * 1000), // 15 min
    });

    try {
      await emailSvc.sendVerification(email, name, code);
    } catch (mailErr) {
      console.error('Email error:', mailErr);
      return res.status(500).json({ error: 'Account created, but we could not send the verification email. Please contact support.' });
    }

    res.status(201).json({ message: 'Registered. Check email for verification code.', userId: user.id });
  } catch (err) { next(err); }
};

// POST /api/auth/verify-email
exports.verifyEmail = async (req, res, next) => {
  try {
    const { email, code } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    if (user.verified) return res.json({ message: 'Already verified' });
    if (user.verify_code !== code || user.verify_expires < new Date())
      return res.status(400).json({ error: 'Invalid or expired code' });

    await user.update({ verified: true, verify_code: null, verify_expires: null });
    res.json({
      message: 'Email verified',
      token: genToken(user.id),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        location: user.location,
        verified: true,
      },
    });
  } catch (err) { next(err); }
};

// POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    res.json({
      token: genToken(user.id),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        location: user.location,
        verified: user.verified,
      },
    });
  } catch (err) { next(err); }
};

// GET /api/auth/me
exports.me = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.userId, { attributes: { exclude: ['password', 'verify_code'] } });
    res.json(user);
  } catch (err) { next(err); }
};

// GET /api/auth/employers
exports.getEmployers = async (req, res, next) => {
  try {
    const { location, nearby } = req.query;
    const where = { role: 'employer', verified: true };
    const useNearby = nearby === true || nearby === 'true';
    const normalizedLocation = normalizeDistrict(location);

    if (normalizedLocation) {
      where.location = useNearby
        ? { [Op.in]: nearbyDistricts(normalizedLocation) }
        : normalizedLocation;
    } else if (location) {
      where.location = { [Op.like]: `%${location}%` };
    }

    const employers = await User.findAll({
      where,
      attributes: ['id', 'name', 'email', 'verified', 'location'],
      order: [['created_at', 'DESC']],
      limit: 30,
    });

    const bookingCounts = await Promise.all(
      employers.map(async (employer) => ({
        id: employer.id,
        booking_count: await Booking.count({ where: { employer_id: employer.id } }),
      }))
    );
    const bookingByEmployer = bookingCounts.reduce((acc, item) => {
      acc[item.id] = item.booking_count;
      return acc;
    }, {});

    res.json(
      employers.map((employer) => ({
        ...employer.toJSON(),
        booking_count: bookingByEmployer[employer.id] || 0,
      }))
    );
  } catch (err) { next(err); }
};
