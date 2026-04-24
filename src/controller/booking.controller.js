const { Booking, Worker, User } = require('../database/index');

exports.create = async (req, res, next) => {
  try {
    const { worker_id, date, time_slot, notes } = req.body;
    if (!worker_id || !date || !time_slot) {
      return res.status(400).json({ success: false, message: 'worker_id, date and time_slot are required' });
    }

    const employer = await User.findByPk(req.userId);
    if (!employer || employer.role !== 'employer') {
      return res.status(403).json({ success: false, message: 'Only employers can create bookings' });
    }

    const worker = await Worker.findByPk(worker_id);
    if (!worker) {
      return res.status(404).json({ success: false, message: 'Worker not found' });
    }

    const booking = await Booking.create({
      employer_id: req.userId,
      worker_id,
      date,
      time_slot,
      notes,
      status: 'pending'
    });
    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
};

exports.getEmployerBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.findAll({
      where: { employer_id: req.userId },
      include: [{ 
        model: Worker, 
        as: 'worker',
        include: [{ model: User, attributes: ['name', 'email'] }]
      }],
      order: [['created_at', 'DESC']]
    });
    res.json({ success: true, data: bookings });
  } catch (err) {
    next(err);
  }
};

exports.getWorkerBookings = async (req, res, next) => {
  try {
    const worker = await Worker.findOne({ where: { user_id: req.userId } });
    if (!worker) return res.status(404).json({ success: false, message: 'Worker profile not found' });

    const bookings = await Booking.findAll({
      where: { worker_id: worker.id },
      include: [{ model: User, as: 'employer', attributes: ['name', 'email'] }],
      order: [['date', 'ASC']]
    });
    res.json({ success: true, data: bookings });
  } catch (err) {
    next(err);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    const worker = await Worker.findByPk(booking.worker_id);
    const isEmployer = booking.employer_id === req.userId;
    const isWorkerOwner = worker && worker.user_id === req.userId;
    if (!isEmployer && !isWorkerOwner) {
      return res.status(403).json({ success: false, message: 'Not allowed to update this booking' });
    }

    booking.status = status;
    await booking.save();
    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
};
