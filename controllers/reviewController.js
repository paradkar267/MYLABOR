const Review = require('../models/Review');
const LaborerProfile = require('../models/LaborerProfile');
const asyncWrapper = require('../middleware/asyncWrapper');
const ExpressError = require('../middleware/ExpressError');

exports.createReview = asyncWrapper(async (req, res) => {
  const { jobId, laborerId, rating, comment } = req.body;

  if (!laborerId || !rating) {
    req.flash('error', 'Please provide a rating.');
    return res.redirect('back');
  }

  if (String(req.user._id) === String(laborerId)) {
    req.flash('error', 'You cannot review your own profile.');
    return res.redirect('back');
  }

  const existing = await Review.findOne({ laborer: laborerId, customer: req.user._id });
  if (existing) {
    req.flash('error', 'You have already reviewed this laborer.');
    return res.redirect('back');
  }

  const laborerProfile = await LaborerProfile.findOne({ user: laborerId }).select('_id');
  if (!laborerProfile) {
    throw new ExpressError('Laborer not found', 404);
  }

  let review;
  try {
    const payload = {
      job: jobId,
      laborer: laborerId,
      customer: req.user._id,
      rating,
      comment,
    };

    if (!jobId) {
      delete payload.job;
    }

    review = await Review.create(payload);
  } catch (e) {
    req.flash('error', e.message || 'Failed to submit review.');
    return res.redirect('back');
  }

  const agg = await Review.aggregate([
    { $match: { laborer: review.laborer } },
    {
      $group: {
        _id: '$laborer',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 },
      },
    },
  ]);

  if (agg.length) {
    await LaborerProfile.findOneAndUpdate(
      { user: laborerId },
      {
        averageRating: agg[0].averageRating,
        totalReviews: agg[0].totalReviews,
      }
    );
  }

  req.flash('success', 'Review submitted.');
  res.redirect('back');
});

exports.deleteReview = asyncWrapper(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) throw new ExpressError('Review not found', 404);

  if (!review.customer.equals(req.user._id)) {
    throw new ExpressError('Not authorized to delete this review', 403);
  }

  const laborerId = review.laborer;
  await review.deleteOne();

  const agg = await Review.aggregate([
    { $match: { laborer: laborerId } },
    {
      $group: {
        _id: '$laborer',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 },
      },
    },
  ]);

  if (agg.length) {
    await LaborerProfile.findOneAndUpdate(
      { user: laborerId },
      { averageRating: agg[0].averageRating, totalReviews: agg[0].totalReviews }
    );
  } else {
    await LaborerProfile.findOneAndUpdate({ user: laborerId }, { averageRating: 0, totalReviews: 0 });
  }

  req.flash('success', 'Review deleted.');
  res.redirect('back');
});

