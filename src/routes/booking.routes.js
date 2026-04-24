const router = require('express').Router();
const ctrl = require('../controller/booking.controller');
const protect = require('../middleware/auth');

router.use(protect); // All booking routes require authentication

router.post('/', ctrl.create);
router.get('/employer', ctrl.getEmployerBookings);
router.get('/worker', ctrl.getWorkerBookings);
router.put('/:id/status', ctrl.updateStatus);

module.exports = router;
