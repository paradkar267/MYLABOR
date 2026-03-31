const mongoose = require('mongoose');

let connectionPromise;
let hasLoggedConnection = false;

function getMongoUri() {
  const mongoUri = process.env.MONGODB_URI || process.env.ATLASDB_URL;

  if (!mongoUri) {
    throw new Error('MONGODB_URI or ATLASDB_URL not set');
  }

  return mongoUri;
}

async function connectDB() {
  if (!connectionPromise) {
    mongoose.set('strictQuery', true);

    connectionPromise = mongoose
      .connect(getMongoUri())
      .then((mongooseInstance) => {
        if (!hasLoggedConnection) {
          console.log('MongoDB connected');
          hasLoggedConnection = true;
        }

        return mongooseInstance;
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
}

function getMongoClientPromise() {
  return connectDB().then((mongooseInstance) => mongooseInstance.connection.getClient());
}

module.exports = {
  connectDB,
  getMongoClientPromise,
  getMongoUri,
};

