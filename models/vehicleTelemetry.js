const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  vehicleId: String,
  soc: Number,
  kwhDeliveredDc: Number,
  batteryTemp: Number,
  timestamp: { type: Date, index: true }
});

module.exports = mongoose.model('vehicle_telemetry', schema);
