const Job = require('../models/Job');
const LaborerProfile = require('../models/LaborerProfile');
const asyncWrapper = require('../middleware/asyncWrapper');
const ExpressError = require('../middleware/ExpressError');
const ApiFeatures = require('../utils/ApiFeatures');

exports.listJobs = asyncWrapper(async (req, res) => {
  const query = Job.find().populate('customer', 'name');
  const features = new ApiFeatures(query, req.query)
    .filter(['category', 'location.city', 'status'])
    .search(['title', 'description'])
    .sort()
    .paginate();

  const jobs = await features.query;
  res.render('jobs/index', { jobs, query: req.query });
});

exports.showJob = asyncWrapper(async (req, res) => {
  const job = await Job.findById(req.params.id)
    .populate('customer', 'name email')
    .populate('laborer', 'name');
  if (!job) throw new ExpressError('Job not found', 404);

  // Fetch laborers matching this job's category (for customers to choose & book)
  const laborers = await LaborerProfile.find({
    categories: job.category,
  })
    .populate('user', 'name email')
    .limit(20);

  res.render('jobs/show', { job, laborers });
});

exports.showCreateForm = (req, res) => {
  res.render('jobs/new');
};

exports.createJob = asyncWrapper(async (req, res) => {
  try {
    const job = await Job.create({
      ...req.body,
      customer: req.user._id,
    });
    req.flash('success', 'Job posted! You can now choose and book laborers for this job.');
    res.redirect(`/jobs/${job._id}`);
  } catch (e) {
    req.flash('error', e.message || 'Failed to post job. Please check your details.');
    res.redirect('/jobs/new');
  }
});

