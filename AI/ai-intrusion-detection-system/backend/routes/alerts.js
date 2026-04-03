const express = require('express');
const { body, param } = require('express-validator');
const router = express.Router();

const alertController = require('../controllers/alertController');
const { protect, authorize } = require('../middleware/auth');

const alertValidation = [
  body('title').notEmpty().trim().withMessage('Title is required'),
  body('description').notEmpty().trim().withMessage('Description is required'),
  body('severity')
    .isIn(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'])
    .withMessage('Severity must be LOW, MEDIUM, HIGH, or CRITICAL'),
  body('sourceIP')
    .matches(/^(\d{1,3}\.){3}\d{1,3}$/)
    .withMessage('Invalid source IP'),
  body('destinationIP')
    .matches(/^(\d{1,3}\.){3}\d{1,3}$/)
    .withMessage('Invalid destination IP'),
  body('port')
    .isInt({ min: 0, max: 65535 })
    .withMessage('Port must be between 0 and 65535'),
];

// Public stats endpoint (no auth required for dashboard)
router.get('/stats/summary', alertController.getAlertStats);

// All other routes require authentication
router.use(protect);

router.get('/', alertController.getAlerts);
router.get('/:id', param('id').isMongoId().withMessage('Invalid alert ID'), alertController.getAlertById);
router.post('/', alertValidation, alertController.createAlert);
router.put('/:id', param('id').isMongoId().withMessage('Invalid alert ID'), alertController.updateAlert);
router.delete('/:id', authorize('admin', 'analyst'), param('id').isMongoId(), alertController.deleteAlert);
router.post('/:id/resolve', param('id').isMongoId(), alertController.resolveAlert);

module.exports = router;
