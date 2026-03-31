require('dotenv').config();

const express = require('express');
const path = require('path');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const csrf = require('csurf');
const passport = require('passport');
const flash = require('connect-flash');
const ejsMate = require('ejs-mate');

const { connectDB } = require('./config/db');
const sessionConfig = require('./config/session');
const configurePassport = require('./config/passport');
const { notFoundHandler, globalErrorHandler } = require('./middleware/error');
const { authLimiter, apiLimiter } = require('./middleware/rateLimiter');

const authRoutes = require('./routes/authRoutes');
const laborerRoutes = require('./routes/laborerRoutes');
const jobRoutes = require('./routes/jobRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const adminRoutes = require('./routes/adminRoutes');
const indexRoutes = require('./routes/index');

const app = express();

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Trust first proxy (Render/Railway/Heroku/etc.)
app.set('trust proxy', 1);

// View engine
app.engine('ejs', ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Body parsers
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Security headers
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

// Logging
if (NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Compression
app.use(compression());

// Session
app.use(sessionConfig());

// Parse multipart before CSRF (so _csrf is in req.body)
const multer = require('multer');
const { laborerImageStorage } = require('./utils/cloudinary');
const laborerUpload = multer({ storage: laborerImageStorage });
app.use((req, res, next) => {
  if (req.method === 'POST' && req.path === '/laborers' && req.headers['content-type']?.includes('multipart/form-data')) {
    return laborerUpload.single('profileImage')(req, res, next);
  }
  next();
});

// Passport
configurePassport(passport);
app.use(passport.initialize());
app.use(passport.session());

// Flash messages
app.use(flash());

// CSRF
const csrfProtection = csrf();
app.use(csrfProtection);

// Locals for views
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  res.locals.csrfToken = req.csrfToken();
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});

// Rate limiting
app.use('/login', authLimiter);
app.use('/api', apiLimiter);

// Routes
app.use('/', indexRoutes);
app.use('/', authRoutes);
app.use('/laborers', laborerRoutes);
app.use('/jobs', jobRoutes);
app.use('/bookings', bookingRoutes);
app.use('/reviews', reviewRoutes);
app.use('/admin', adminRoutes);

// 404 & global error handler
app.use(notFoundHandler);
app.use(globalErrorHandler);

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running in ${NODE_ENV} mode on port ${PORT}`);
    });
  } catch (err) {
    console.error('DB connection error', err);
    process.exit(1);
  }
}

startServer();

