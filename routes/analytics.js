const router = require('express').Router();
const { getPerformance } = require('../controllers/analytics');

router.get('/performance/:vehicleId', getPerformance);

module.exports = router;
