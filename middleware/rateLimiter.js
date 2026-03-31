const rateLimit = require('express-rate-limit');

exports.authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Too many login attempts, please try again later',
});

exports.apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
});

