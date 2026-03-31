const ExpressError = require('./ExpressError');

exports.isLoggedIn = (req, res, next) => {
  if (req.isAuthenticated && req.isAuthenticated()) return next();
  throw new ExpressError('You must be logged in', 401);
};

exports.isRole = (...roles) => (req, res, next) => {
  if (!req.user) throw new ExpressError('Not authenticated', 401);
  if (!roles.includes(req.user.role)) throw new ExpressError('Forbidden', 403);
  next();
};

