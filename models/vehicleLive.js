const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  vehicleId: { type: String, unique: true },
  soc: Number,
  lastKwhDeliveredDc: Number,
  batteryTemp: Number,
  timestamp: Date
});

module.exports = mongoose.model('vehicle_live', schema);
