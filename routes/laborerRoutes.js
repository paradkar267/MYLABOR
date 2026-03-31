const express = require('express');
const router = express.Router();

const laborerController = require('../controllers/laborerController');
const { isLoggedIn, isRole } = require('../middleware/auth');
const { validateLaborerProfile } = require('../middleware/validation');

router.get(
  '/profile/edit',
  isLoggedIn,
  isRole('laborer'),
  laborerController.showProfileForm
);

router
  .route('/')
  .get(laborerController.listLaborers)
  .post(
    isLoggedIn,
    isRole('laborer'),
    validateLaborerProfile,
    laborerController.createOrUpdateProfile
  );

router.get('/:id', laborerController.getLaborerById);

router.get('/:id/dashboard', isLoggedIn, isRole('laborer'), laborerController.getDashboard);

module.exports = router;

