const session = require('express-session');
const MongoStore = require('connect-mongo');
const { getMongoClientPromise } = require('./db');

module.exports = function sessionConfig() {
  const secret = process.env.SESSION_SECRET || 'changeme-session-secret';
  const store = MongoStore.create({
    clientPromise: getMongoClientPromise(),
    collectionName: process.env.SESSION_COLLECTION_NAME || 'sessions',
    ttl: 14 * 24 * 60 * 60,
  });

  store.on('error', (error) => {
    console.error('Mongo session store error', error);
  });

  return session({
    name: 'my_labour.sid',
    secret,
    resave: false,
    saveUninitialized: false,
    store,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  });
};

