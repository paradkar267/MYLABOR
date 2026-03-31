const express = require('express');
const router = express.Router();

const reviewController = require('../controllers/reviewController');
const { isLoggedIn } = require('../middleware/auth');

router.post('/', isLoggedIn, reviewController.createReview);
router.post('/:id/delete', isLoggedIn, reviewController.deleteReview);

module.exports = router;

