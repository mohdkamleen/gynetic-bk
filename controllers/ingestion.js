const MeterTelemetry = require('../models/meterTelemetry');
const VehicleTelemetry = require('../models/vehicleTelemetry');
const MeterLive = require('../models/meterLive');
const VehicleLive = require('../models/vehicleLive');

exports.ingestMeter = async (req, res) => {
  const { meterId, kwhConsumedAc, voltage, timestamp } = req.body;

  await MeterTelemetry.create({ meterId, kwhConsumedAc, voltage, timestamp });

  await MeterLive.updateOne(
    { meterId },
    { $set: { lastKwhConsumedAc: kwhConsumedAc, voltage, updatedAt: new Date() }},
    { upsert: true }
  );

  res.json({ status: 'meter ingested' });
};

exports.ingestVehicle = async (req, res) => {
  const { vehicleId, soc, kwhDeliveredDc, batteryTemp, timestamp } = req.body;

  await VehicleTelemetry.create({ vehicleId, soc, kwhDeliveredDc, batteryTemp, timestamp });

  await VehicleLive.updateOne(
    { vehicleId },
    { $set: { soc, lastKwhDeliveredDc: kwhDeliveredDc, batteryTemp, updatedAt: new Date() }},
    { upsert: true }
  );

  res.json({ status: 'vehicle ingested' });
};
