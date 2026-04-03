const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Alert title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Alert description is required'],
      trim: true,
    },
    severity: {
      type: String,
      enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
      required: [true, 'Severity level is required'],
      index: true,
    },
    status: {
      type: String,
      enum: ['OPEN', 'INVESTIGATING', 'RESOLVED', 'FALSE_POSITIVE'],
      default: 'OPEN',
      index: true,
    },
    attackType: {
      type: String,
      enum: ['DoS', 'Probe', 'R2L', 'U2R', 'Normal', 'Unknown'],
      default: 'Unknown',
      index: true,
    },
    sourceIP: {
      type: String,
      required: [true, 'Source IP is required'],
      validate: {
        validator: (v) => /^(\d{1,3}\.){3}\d{1,3}$/.test(v),
        message: 'Invalid IP address format',
      },
    },
    destinationIP: {
      type: String,
      required: [true, 'Destination IP is required'],
      validate: {
        validator: (v) => /^(\d{1,3}\.){3}\d{1,3}$/.test(v),
        message: 'Invalid IP address format',
      },
    },
    port: {
      type: Number,
      required: [true, 'Port is required'],
      min: [0, 'Port must be between 0 and 65535'],
      max: [65535, 'Port must be between 0 and 65535'],
    },
    protocol: {
      type: String,
      enum: ['TCP', 'UDP', 'ICMP', 'OTHER'],
      default: 'TCP',
    },
    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
    confidence: {
      type: Number,
      min: 0,
      max: 1,
      default: 0.5,
    },
    resolved: {
      type: Boolean,
      default: false,
    },
    resolvedAt: {
      type: Date,
      default: null,
    },
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    rawFeatures: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    aiPrediction: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Compound indexes for common queries
alertSchema.index({ severity: 1, status: 1 });
alertSchema.index({ timestamp: -1, severity: 1 });
alertSchema.index({ sourceIP: 1, timestamp: -1 });

// Pre-save hook: auto-set resolvedAt
alertSchema.pre('save', function (next) {
  if (this.isModified('resolved') && this.resolved && !this.resolvedAt) {
    this.resolvedAt = new Date();
    this.status = 'RESOLVED';
  }
  next();
});

// Virtual: age in minutes
alertSchema.virtual('ageMinutes').get(function () {
  return Math.floor((Date.now() - this.timestamp.getTime()) / 60000);
});

// Static: get alerts today
alertSchema.statics.getAlertsToday = function () {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  return this.find({ timestamp: { $gte: start } });
};

// Static: severity summary
alertSchema.statics.getSeveritySummary = async function () {
  return this.aggregate([
    { $group: { _id: '$severity', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);
};

module.exports = mongoose.model('Alert', alertSchema);
