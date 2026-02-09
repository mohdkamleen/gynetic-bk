const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  meterId: String,
  kwhConsumedAc: Number,
  voltage: Number,
  timestamp: { type: Date, index: true }
});

module.exports = mongoose.model('meter_telemetry', schema);
