const router = require('express').Router();
const {ingestMeter, ingestVehicle} = require('../controllers/ingestion');

router.post('/meter', ingestMeter);
router.post('/vehicle', ingestVehicle);

module.exports = router;
