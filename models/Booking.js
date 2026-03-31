const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    laborer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
      index: true,
    },
    scheduledAt: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'completed', 'cancelled'],
      default: 'pending',
      index: true,
    },
    totalPrice: {
      type: Number,
      min: 0,
    },
    location: {
      city: { type: String, trim: true },
      address: { type: String, trim: true },
    },
    notes: {
      type: String,
      maxlength: 1000,
    },
  },
  { timestamps: true }
);

bookingSchema.index({ laborer: 1, scheduledAt: 1 });

module.exports = mongoose.model('Booking', bookingSchema);

