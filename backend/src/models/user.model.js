const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    mobile: { type: String, trim: true, default: '', index: true },
    email: { type: String, trim: true, lowercase: true, default: '', index: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['customer', 'vendor', 'admin'],
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['Active', 'Review', 'Suspended', 'Blocked'],
      default: 'Active',
    },
    storeAddress: {
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      pin: { type: String, default: '', index: true },
    },
    serviceRadiusKm: { type: Number, default: 25 },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        default: [0, 0],
      },
    },
  },
  { timestamps: true },
);

userSchema.index({ role: 1, mobile: 1 });
userSchema.index({ role: 1, email: 1 });
userSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('User', userSchema);
