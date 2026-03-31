const ExpressError = require('./ExpressError');

exports.notFoundHandler = (req, res, next) => {
  const err = new ExpressError('Page not found', 404);
  next(err);
};

exports.globalErrorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || (err.code === 'EBADCSRFTOKEN' ? 403 : 500);
  const env = req.app.get('env');

  // Ensure layout partials have required vars (errors can occur before locals middleware)
  res.locals.currentUser = res.locals.currentUser ?? req.user ?? null;
  try {
    res.locals.csrfToken = res.locals.csrfToken ?? (typeof req.csrfToken === 'function' ? req.csrfToken() : '');
  } catch {
    res.locals.csrfToken = res.locals.csrfToken ?? '';
  }

  // User-friendly messages for common errors
  let message = err.message;
  if (statusCode === 404) message = 'Page not found';
  else if (statusCode === 403) message = err.code === 'EBADCSRFTOKEN' ? 'Session expired. Please try again.' : 'Access denied';
  else if (statusCode === 400 && err.details) message = err.details.map((d) => d.msg || d.message).join('. ') || err.message;

  if (env === 'development') {
    console.error(err);
    return res.status(statusCode).render('errors/500', {
      message,
      error: err,
    });
  }

  if (statusCode === 404) {
    return res.status(404).render('errors/404');
  }

  return res.status(statusCode).render('errors/500', {
    message: statusCode >= 500 ? 'Something went wrong. Please try again later.' : message,
    error: {},
  });
};

