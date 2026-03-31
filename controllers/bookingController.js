const Booking = require('../models/Booking');
const Job = require('../models/Job');
const User = require('../models/User');
const LaborerProfile = require('../models/LaborerProfile');
const asyncWrapper = require('../middleware/asyncWrapper');
const ExpressError = require('../middleware/ExpressError');
const { sendBookingAcceptedEmail } = require('../utils/email');

exports.showRequestForm = asyncWrapper(async (req, res) => {
  const LaborerProfile = require('../models/LaborerProfile');
  const laborer = await LaborerProfile.findById(req.params.laborerId).populate('user', 'name email');
  if (!laborer) throw new ExpressError('Laborer not found', 404);
  res.render('bookings/request', { laborer });
});

exports.createRequest = asyncWrapper(async (req, res) => {
  const { title, description, category, budget, scheduledAt, totalPrice, notes, location } = req.body;
  const laborerId = req.params.laborerId;

  if (!title || !description || !category || !budget || !scheduledAt || !location || !location.city) {
    req.flash('error', 'Please fill all required fields (title, description, category, budget, date, city).');
    return res.redirect(`/bookings/request/${laborerId}`);
  }

  const LaborerProfile = require('../models/LaborerProfile');
  const laborer = await LaborerProfile.findById(laborerId).populate('user');
  if (!laborer) {
    req.flash('error', 'Laborer not found.');
    return res.redirect('/laborers');
  }

  try {
    const job = await Job.create({
      title,
      description,
      category,
      budget: Number(budget),
      customer: req.user._id,
      status: 'open',
      location,
    });

    await Booking.create({
      job: job._id,
      laborer: laborer.user._id,
      customer: req.user._id,
      scheduledAt,
      totalPrice: totalPrice ? Number(totalPrice) : undefined,
      location,
      notes,
    });
  } catch (e) {
    req.flash('error', e.message || 'Failed to create booking. Please try again.');
    return res.redirect(`/bookings/request/${laborerId}`);
  }

  req.flash('success', 'Booking request sent! The laborer will be notified.');
  res.redirect('/bookings');
});

exports.showBookingForm = asyncWrapper(async (req, res) => {
  const { jobId, laborerId } = req.query;
  if (!jobId || !laborerId) {
    req.flash('error', 'Invalid booking link. Please select a laborer from your job page.');
    return res.redirect('/jobs');
  }

  const [job, laborerUser, laborerProfile] = await Promise.all([
    Job.findById(jobId).populate('customer', 'name'),
    User.findById(laborerId).select('name email'),
    LaborerProfile.findOne({ user: laborerId }),
  ]);

  if (!job || !laborerUser) {
    req.flash('error', 'Job or laborer not found.');
    return res.redirect('/jobs');
  }
  const customerId = job.customer._id || job.customer;
  if (String(customerId) !== String(req.user._id)) {
    req.flash('error', 'You can only book laborers for your own jobs.');
    return res.redirect('/jobs');
  }

  res.render('bookings/new', { job, laborer: laborerUser, laborerProfile });
});

exports.listBookings = asyncWrapper(async (req, res) => {
  const filter = {};
  if (req.user.role === 'customer') filter.customer = req.user._id;
  if (req.user.role === 'laborer') filter.laborer = req.user._id;

  const bookings = await Booking.find(filter)
    .populate('job')
    .populate('customer', 'name email')
    .populate('laborer', 'name email')
    .sort('-createdAt');

  res.render('bookings/index', { bookings });
});

exports.createBooking = asyncWrapper(async (req, res) => {
  const { jobId, laborerId, scheduledAt, totalPrice, notes, location } = req.body;
  if (!jobId || !laborerId || !scheduledAt || !location || !location.city) {
    req.flash('error', 'Job, laborer, scheduled date, and city are required.');
    return res.redirect('back');
  }

  try {
    await Booking.create({
      job: jobId,
      laborer: laborerId,
      customer: req.user._id,
      scheduledAt,
      totalPrice,
      location,
      notes,
    });
  } catch (e) {
    req.flash('error', e.message || 'Failed to create booking.');
    return res.redirect('back');
  }

  req.flash('success', 'Booking request sent!');
  res.redirect('/bookings');
});

exports.updateStatus = asyncWrapper(async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate('customer', 'name email')
    .populate('laborer', 'name email')
    .populate('job');
  if (!booking) throw new ExpressError('Booking not found', 404);

  const previousStatus = booking.status;
  const nextStatus = req.body.status;
  const role = req.user.role;

  const bookingCustomerId = booking.customer && booking.customer._id ? booking.customer._id : booking.customer;
  const bookingLaborerId = booking.laborer && booking.laborer._id ? booking.laborer._id : booking.laborer;

  const isCustomer = role === 'customer' && String(bookingCustomerId) === String(req.user._id);
  const isLaborer = role === 'laborer' && String(bookingLaborerId) === String(req.user._id);

  if (!isCustomer && !isLaborer) {
    req.flash('error', 'You are not allowed to update this booking.');
    return res.redirect('/bookings');
  }

  const allowedByRole = {
    customer: ['cancelled'],
    laborer: ['accepted', 'rejected', 'completed'],
  };

  if (!allowedByRole[role] || !allowedByRole[role].includes(nextStatus)) {
    req.flash('error', 'Invalid booking status update.');
    return res.redirect('/bookings');
  }

  if (['completed', 'cancelled', 'rejected'].includes(booking.status)) {
    req.flash('error', 'This booking can no longer be updated.');
    return res.redirect('/bookings');
  }

  if (nextStatus === 'cancelled' && !['pending', 'accepted'].includes(booking.status)) {
    req.flash('error', 'You can only cancel pending or accepted bookings.');
    return res.redirect('/bookings');
  }

  booking.status = nextStatus;
  await booking.save();

  if (role === 'laborer' && nextStatus === 'accepted' && previousStatus !== 'accepted') {
    try {
      await sendBookingAcceptedEmail({
        customer: booking.customer,
        laborer: booking.laborer,
        booking,
        job: booking.job,
      });
    } catch (emailErr) {
      console.error('Failed to send booking accepted email', emailErr);
      req.flash('error', 'Booking accepted, but failed to send email notification.');
      return res.redirect('/bookings');
    }
  }

  req.flash('success', 'Booking status updated.');
  if (nextStatus === 'cancelled' && role === 'customer') {
    return res.redirect('/laborers');
  }
  res.redirect('/bookings');
});

