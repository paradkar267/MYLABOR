const User = require('../models/User');
const ExpressError = require('../middleware/ExpressError');
const asyncWrapper = require('../middleware/asyncWrapper');

exports.showRegisterForm = (req, res) => {
  res.render('auth/register');
};

exports.register = asyncWrapper(async (req, res) => {
  const { name, email, password, role } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    req.flash('error', 'Email already registered. Please login or use a different email.');
    return res.redirect('/register');
  }

  const userRole = role || 'customer';
  const user = await User.create({ name, email, password, role: userRole });

  req.login(user, (err) => {
    if (err) {
      throw err;
    }
    req.flash('success', user.role === 'laborer' ? 'Account created! Complete your profile.' : 'Account created! You can now post jobs and book laborers.');
    const redirectUrl = user.role === 'laborer' ? '/laborers/profile/edit' : '/';
    res.redirect(redirectUrl);
  });
});

exports.showLoginForm = (req, res) => {
  res.render('auth/login');
};

exports.login = (req, res) => {
  req.flash('success', 'Welcome back!');
  res.redirect('/');
};

exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.session.destroy(() => {
      res.clearCookie('my_labour.sid');
      res.redirect('/');
    });
  });
};

