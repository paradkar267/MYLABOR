const express = require('express');
const passport = require('passport');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateRegister } = require('../middleware/validation');

router
  .route('/register')
  .get(authController.showRegisterForm)
  .post(validateRegister, authController.register);

router
  .route('/login')
  .get(authController.showLoginForm)
  .post(
    passport.authenticate('local', {
      failureRedirect: '/login',
      failureFlash: true,
    }),
    authController.login
  );

router.post('/logout', authController.logout);

module.exports = router;

