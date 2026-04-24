const router = require('express').Router();
const { User, Worker, Booking } = require('../database/index');
const protect = require('../middleware/auth');

// Middleware to check if user is admin
const adminOnly = async (req, res, next) => {
  const user = await User.findByPk(req.userId);
  if (user && user.role === 'admin') next();
  else res.status(403).json({ error: 'Access denied. Admins only.' });
};

// GET /api/admin/users/count
router.get('/users/count', protect, adminOnly, async (req, res) => {
  const count = await User.count();
  res.json({ success: true, count });
});

// GET /api/admin/bookings/count
router.get('/bookings/count', protect, adminOnly, async (req, res) => {
  const count = await Booking.count();
  res.json({ success: true, count });
});

// GET /api/admin/workers/pending
router.get('/workers/pending', protect, adminOnly, async (req, res) => {
  const workers = await Worker.findAll({
    include: [{ model: User, where: { verified: false }, attributes: ['name', 'email'] }]
  });
  res.json(workers);
});

// PUT /api/admin/workers/:id/verify
router.put('/workers/:id/verify', protect, adminOnly, async (req, res) => {
  const worker = await Worker.findByPk(req.params.id);
  if (!worker) return res.status(404).json({ error: 'Worker not found' });
  
  const user = await User.findByPk(worker.user_id);
  await user.update({ verified: req.body.verified });
  
  res.json({ success: true, message: 'Worker status updated' });
});

module.exports = router;
