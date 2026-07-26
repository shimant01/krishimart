const mongoose = require('mongoose');

const hubSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  division: { type: String, required: true },
  manager: { type: String, required: true },
  managerInitials: { type: String },
  farmersServed: { type: Number, default: 0 },
  storageCapacity: { type: Number, default: 0 }, // percentage
  maxCapacity: { type: Number, default: 5000 }, // kg
  currentLoad: { type: Number, default: 0 }, // kg
  pendingPickups: { type: Number, default: 0 },
  staffCount: { type: Number, default: 0 },
  status: { type: String, enum: ['operational', 'at_capacity', 'maintenance', 'inactive'], default: 'operational' },
  coordinates: { lat: Number, lng: Number },
}, { timestamps: true });

module.exports = mongoose.model('Hub', hubSchema);
