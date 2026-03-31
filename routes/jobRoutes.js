const express = require('express');
const router = express.Router();

const jobController = require('../controllers/jobController');
const { isLoggedIn, isRole } = require('../middleware/auth');

router
  .route('/')
  .get(jobController.listJobs)
  .post(isLoggedIn, isRole('customer'), jobController.createJob);

router.get('/new', isLoggedIn, isRole('customer'), jobController.showCreateForm);

router.get('/:id', jobController.showJob);

module.exports = router;

