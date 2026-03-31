require('dotenv').config();

const connectDB = require('../config/db');
const User = require('../models/User');

async function seed() {
  await connectDB();

  const sampleEmail = 'sample.user@example.com';
  const existing = await User.findOne({ email: sampleEmail }).select('_id');
  if (existing) {
    console.log('Sample user already exists:', existing._id.toString());
    process.exit(0);
  }

  const user = await User.create({
    name: 'Sample User',
    email: sampleEmail,
    password: 'SamplePass123!',
    role: 'customer',
    isActive: true,
    lastLoginAt: new Date(),
  });

  console.log('Sample user created:', user._id.toString());
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
