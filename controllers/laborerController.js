const LaborerProfile = require('../models/LaborerProfile');
const Review = require('../models/Review');
const asyncWrapper = require('../middleware/asyncWrapper');
const ExpressError = require('../middleware/ExpressError');
const ApiFeatures = require('../utils/ApiFeatures');

exports.listLaborers = asyncWrapper(async (req, res) => {
  const query = LaborerProfile.find().populate('user', 'name email');
  const features = new ApiFeatures(query, req.query)
    .filter(['categories', 'location.city'])
    .search(['skills', 'location.city'])
    .sort()
    .paginate();

  const laborers = await features.query;
  res.render('laborers/index', { laborers, query: req.query });
});

exports.getLaborerById = asyncWrapper(async (req, res) => {
  const laborer = await LaborerProfile.findById(req.params.id).populate('user', 'name email');
  if (!laborer) throw new ExpressError('Laborer not found', 404);

  const reviews = await Review.find({ laborer: laborer.user._id })
    .populate('customer', 'name')
    .populate('job', 'title')
    .sort('-createdAt');

  res.render('laborers/show', { laborer, reviews });
});

exports.showProfileForm = asyncWrapper(async (req, res) => {
  const profile = await LaborerProfile.findOne({ user: req.user._id });
  res.render('laborers/profile-form', { profile });
});

exports.createOrUpdateProfile = asyncWrapper(async (req, res) => {
  const userId = req.user._id;
  const data = {
    ...req.body,
    user: userId,
  };

  if (req.body.categories) {
    data.categories = Array.isArray(req.body.categories) ? req.body.categories : [req.body.categories];
  }

  if (req.file) {
    data.profileImageUrl = req.file.path;
  }

  // After saving profile, take labourer to jobs page to see available work
  try {
    await LaborerProfile.findOneAndUpdate({ user: userId }, data, {
      new: true,
      upsert: true,
      runValidators: true,
    });
  } catch (e) {
    req.flash('error', e.message || 'Failed to save profile. Please check your details.');
    return res.redirect('/laborers/profile/edit');
  }

  req.flash('success', 'Profile saved! You can now browse jobs.');
  res.redirect('/jobs');
});

exports.getDashboard = asyncWrapper(async (req, res) => {
  const profile = await LaborerProfile.findOne({ user: req.user._id });
  if (!profile) throw new ExpressError('Profile not found', 404);
  res.render('laborers/dashboard', { profile });
});

