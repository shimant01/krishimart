const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  password: { type: String },
  role: { type: String, enum: ['farmer', 'customer', 'admin'], default: 'customer' },
  firebaseUid: { type: String },
  avatar: { type: String, default: '' },
  address: { type: String, default: '' },
  district: { type: String, default: '' },
  isVerified: { type: Boolean, default: false },
  farmName: { type: String },
  farmLocation: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
