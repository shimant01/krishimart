const mongoose = require('mongoose');

const batchItemSchema = new mongoose.Schema({
  farmerName: String,
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  productName: String,
  quantity: Number,
  unit: String,
  volume: Number,
  hubName: String,
});

const batchSchema = new mongoose.Schema({
  batchId: { type: String, unique: true },
  vanId: { type: String, required: true },
  route: { type: String, required: true },
  driver: { type: String },
  items: [batchItemSchema],
  totalWeight: { type: Number, default: 0 },
  totalVolume: { type: Number, default: 0 },
  maxWeight: { type: Number, default: 3000 },
  maxVolume: { type: Number, default: 12 },
  status: {
    type: String,
    enum: ['building', 'assigned', 'en_route', 'sorting', 'completed'],
    default: 'building'
  },
  estimatedArrival: { type: Date },
}, { timestamps: true });

batchSchema.pre('save', function (next) {
  if (!this.batchId) {
    this.batchId = '#BCH-' + Math.floor(8000 + Math.random() * 1000);
  }
  next();
});

module.exports = mongoose.model('Batch', batchSchema);
