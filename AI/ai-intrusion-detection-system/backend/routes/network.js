const express = require('express');
const router = express.Router();

const networkController = require('../controllers/networkController');
const { protect } = require('../middleware/auth');

// Public: stats for dashboard
router.get('/stats', networkController.getNetworkStats);

// Protected routes
router.use(protect);

router.get('/logs', networkController.getNetworkLogs);
router.post('/analyze', networkController.analyzeTraffic);

module.exports = router;
