const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  meterId: { type: String, unique: true },
  lastKwhConsumedAc: Number,
  voltage: Number,
  timestamp: Date
});

module.exports = mongoose.model('meter_live', schema);
