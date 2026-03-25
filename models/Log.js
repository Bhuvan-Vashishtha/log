const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  level: {
    type: String,
    enum: ['error', 'warn', 'info', 'debug'],
    index: true
  },
  service: {
    type: String,
    required: true,
    index: true
  },
  message: {
    type: String,
    required: true
  },
  tenantId: {
    type: String,
    required: true,
    index: true
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true
});

// Compound index for efficient queries
logSchema.index({ tenantId: 1, timestamp: -1, level: 1 });

module.exports = mongoose.model('Log', logSchema);