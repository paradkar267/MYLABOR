const express = require('express');
const router = express.Router();

const bookingController = require('../controllers/bookingController');
const { isLoggedIn, isRole } = require('../middleware/auth');

router.use(isLoggedIn);

router.get('/request/:laborerId', isRole('customer'), bookingController.showRequestForm);
router.post('/request/:laborerId', isRole('customer'), bookingController.createRequest);

router.get('/new', isRole('customer'), bookingController.showBookingForm);

router
  .route('/')
  .get(bookingController.listBookings)
  .post(isRole('customer'), bookingController.createBooking);

router.post('/:id/status', bookingController.updateStatus);

module.exports = router;

