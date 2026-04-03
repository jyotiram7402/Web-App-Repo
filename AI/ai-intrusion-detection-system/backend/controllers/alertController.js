const { validationResult } = require('express-validator');
const Alert = require('../models/Alert');

// GET /api/alerts
exports.getAlerts = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      severity,
      status,
      attackType,
      sourceIP,
      sortBy = 'timestamp',
      sortOrder = 'desc',
    } = req.query;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const filter = {};
    if (severity) filter.severity = severity.toUpperCase();
    if (status) filter.status = status.toUpperCase();
    if (attackType) filter.attackType = attackType;
    if (sourceIP) filter.sourceIP = { $regex: sourceIP, $options: 'i' };

    const sortDir = sortOrder === 'asc' ? 1 : -1;

    const [alerts, total] = await Promise.all([
      Alert.find(filter)
        .sort({ [sortBy]: sortDir })
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Alert.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: alerts,
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/alerts/:id
exports.getAlertById = async (req, res, next) => {
  try {
    const alert = await Alert.findById(req.params.id).lean();
    if (!alert) {
      return res.status(404).json({ success: false, error: 'Alert not found' });
    }
    res.json({ success: true, data: alert });
  } catch (err) {
    next(err);
  }
};

// POST /api/alerts
exports.createAlert = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array(),
      });
    }

    const alert = await Alert.create(req.body);
    res.status(201).json({ success: true, data: alert });
  } catch (err) {
    next(err);
  }
};

// PUT /api/alerts/:id
exports.updateAlert = async (req, res, next) => {
  try {
    const allowedUpdates = [
      'title', 'description', 'severity', 'status', 'attackType',
      'resolved', 'resolvedAt', 'resolvedBy', 'aiPrediction',
    ];

    const updates = {};
    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!alert) {
      return res.status(404).json({ success: false, error: 'Alert not found' });
    }

    res.json({ success: true, data: alert });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/alerts/:id
exports.deleteAlert = async (req, res, next) => {
  try {
    const alert = await Alert.findByIdAndDelete(req.params.id);
    if (!alert) {
      return res.status(404).json({ success: false, error: 'Alert not found' });
    }
    res.json({ success: true, message: 'Alert deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// GET /api/alerts/stats/summary
exports.getAlertStats = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      total,
      todayCount,
      openCount,
      criticalCount,
      severitySummary,
      typeSummary,
      recentTrend,
    ] = await Promise.all([
      Alert.countDocuments(),
      Alert.countDocuments({ timestamp: { $gte: today } }),
      Alert.countDocuments({ status: 'OPEN' }),
      Alert.countDocuments({ severity: 'CRITICAL', status: { $ne: 'RESOLVED' } }),
      Alert.getSeveritySummary(),
      Alert.aggregate([
        { $group: { _id: '$attackType', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Alert.aggregate([
        {
          $match: {
            timestamp: { $gte: new Date(Date.now() - 7 * 24 * 3600000) },
          },
        },
        {
          $group: {
            _id: {
              $dateToString: { format: '%Y-%m-%d', date: '$timestamp' },
            },
            count: { $sum: 1 },
            critical: {
              $sum: { $cond: [{ $eq: ['$severity', 'CRITICAL'] }, 1, 0] },
            },
          },
        },
        { $sort: { _id: 1 } },
      ]),
    ]);

    res.json({
      success: true,
      data: {
        total,
        todayCount,
        openCount,
        criticalCount,
        severitySummary,
        typeSummary,
        recentTrend,
      },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/alerts/:id/resolve
exports.resolveAlert = async (req, res, next) => {
  try {
    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      {
        resolved: true,
        status: 'RESOLVED',
        resolvedAt: new Date(),
        resolvedBy: req.user ? req.user.id : null,
      },
      { new: true }
    );

    if (!alert) {
      return res.status(404).json({ success: false, error: 'Alert not found' });
    }

    res.json({ success: true, data: alert, message: 'Alert resolved' });
  } catch (err) {
    next(err);
  }
};
