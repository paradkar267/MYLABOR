const { body, validationResult } = require('express-validator');
const ExpressError = require('./ExpressError');

exports.validateRegister = [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Enter a valid email'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('role').optional().isIn(['customer', 'laborer']).withMessage('Invalid role'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('auth/register', { errors: errors.array(), body: req.body });
    }
    next();
  },
];

exports.validateLaborerProfile = [
  body('hourlyRate').optional().isFloat({ min: 0 }),
  body('age').optional().isInt({ min: 16, max: 80 }),
  body('experienceYears').optional().isInt({ min: 0, max: 60 }),
  body('categories').optional(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new ExpressError('Validation failed', 400, errors.array());
    }
    next();
  },
];

