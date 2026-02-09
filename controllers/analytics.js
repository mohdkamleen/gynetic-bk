const VehicleTelemetry = require('../models/vehicleTelemetry');
const MeterTelemetry = require('../models/meterTelemetry');

exports.getPerformance = async (req, res) => {
  const { vehicleId } = req.params;
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const dc = await VehicleTelemetry.aggregate([
    { $match: { vehicleId, timestamp: { $gte: since } } },
    {
      $group: {
        _id: null,
        totalDc: { $sum: '$kwhDeliveredDc' },
        avgTemp: { $avg: '$batteryTemp' }
      }
    }
  ]);

  const ac = await MeterTelemetry.aggregate([
    { $match: { meterId: vehicleId, timestamp: { $gte: since } } },
    {
      $group: {
        _id: null,
        totalAc: { $sum: '$kwhConsumedAc' }
      }
    }
  ]);

  // ✅ NO DATA CHECK
  const noDcData = !dc.length;
  const noAcData = !ac.length;

  if (noDcData && noAcData) {
    return res.status(404).json({
      vehicleId,
      status: 'unavailable',
      message: 'No telemetry data available for last 24 hours'
    });
  }

  const totalDc = dc[0]?.totalDc ?? null;
  const totalAc = ac[0]?.totalAc ?? null;

  res.json({
    vehicleId,
    totalDc,
    totalAc,
    efficiency:
      totalDc !== null && totalAc !== null && totalAc > 0
        ? ((totalDc / totalAc) * 100).toFixed(2) + '%'
        : 'unavailable',
    avgBatteryTemp: dc[0]?.avgTemp ?? 'unavailable'
  });
};

