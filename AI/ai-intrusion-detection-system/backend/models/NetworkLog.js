const mongoose = require('mongoose');

const networkLogSchema = new mongoose.Schema(
  {
    sourceIP: {
      type: String,
      required: true,
    },
    destinationIP: {
      type: String,
      required: true,
    },
    protocol: {
      type: String,
      enum: ['TCP', 'UDP', 'ICMP', 'OTHER'],
      default: 'TCP',
    },
    port: {
      type: Number,
      min: 0,
      max: 65535,
    },
    duration: {
      type: Number, // seconds
      default: 0,
    },
    bytesIn: {
      type: Number,
      default: 0,
    },
    bytesOut: {
      type: Number,
      default: 0,
    },
    packetsIn: {
      type: Number,
      default: 0,
    },
    packetsOut: {
      type: Number,
      default: 0,
    },
    flags: {
      type: [String],
      default: [],
    },
    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
    predicted: {
      type: Boolean,
      default: false,
    },
    prediction: {
      type: String,
      default: null,
    },
    confidence: {
      type: Number,
      min: 0,
      max: 1,
      default: null,
    },
    alertId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Alert',
      default: null,
    },
    rawFeatures: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
);

// Indexes
networkLogSchema.index({ timestamp: -1 });
networkLogSchema.index({ sourceIP: 1 });
networkLogSchema.index({ predicted: 1, prediction: 1 });

// TTL index: auto-delete logs older than 30 days
networkLogSchema.index({ timestamp: 1 }, { expireAfterSeconds: 30 * 24 * 3600 });

// Virtual: total bytes
networkLogSchema.virtual('totalBytes').get(function () {
  return this.bytesIn + this.bytesOut;
});

// Static: aggregate traffic stats for the last N hours
networkLogSchema.statics.getTrafficStats = async function (hours = 24) {
  const since = new Date(Date.now() - hours * 3600000);
  return this.aggregate([
    { $match: { timestamp: { $gte: since } } },
    {
      $group: {
        _id: {
          $dateToString: {
            format: '%H:%M',
            date: '$timestamp',
          },
        },
        inbound: { $sum: '$bytesIn' },
        outbound: { $sum: '$bytesOut' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);
};

module.exports = mongoose.model('NetworkLog', networkLogSchema);
