const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminController');
const { isLoggedIn, isRole } = require('../middleware/auth');

router.use(isLoggedIn, isRole('admin'));

router.get('/dashboard', adminController.dashboard);

module.exports = router;

