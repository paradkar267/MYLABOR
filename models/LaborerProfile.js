const mongoose = require('mongoose');

const laborerProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    age: {
      type: Number,
      min: 16,
      max: 80,
    },
    experienceYears: {
      type: Number,
      min: 0,
      max: 60,
    },
    categories: [
      {
        type: String,
        enum: ['construction', 'plumber', 'electrician', 'gardener', 'painter', 'other'],
      },
    ],
    skills: [{ type: String, trim: true }],
    hourlyRate: {
      type: Number,
      min: 0,
      required: true,
    },
    bio: {
      type: String,
      maxlength: 1000,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        index: '2dsphere',
      },
      city: { type: String, trim: true, index: true },
      country: { type: String, trim: true },
    },
    availability: {
      type: String,
      enum: ['available', 'busy', 'offline'],
      default: 'available',
    },
    averageRating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
      index: true,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
    profileImageUrl: String,
    galleryImages: [String],
  },
  { timestamps: true }
);

laborerProfileSchema.index({
  'location.city': 1,
  categories: 1,
  hourlyRate: 1,
});

module.exports = mongoose.model('LaborerProfile', laborerProfileSchema);

