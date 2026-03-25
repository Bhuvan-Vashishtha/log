const express = require('express');
const router = express.Router();
const Log = require('../models/Log');

// Get logs with filtering
router.get('/', async (req, res) => {
  try {
    const { tenantId, service, level, startDate, endDate, page = 1, limit = 50 } = req.query;

    const query = {};
    if (tenantId) query.tenantId = tenantId;
    if (service) query.service = service;
    if (level) query.level = level;
    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) query.timestamp.$gte = new Date(startDate);
      if (endDate) query.timestamp.$lte = new Date(endDate);
    }

    const logs = await Log.find(query)
      .sort({ timestamp: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const count = await Log.countDocuments(query);

    res.json({
      logs,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      totalLogs: count
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get log statistics
router.get('/stats', async (req, res) => {
  try {
    const { tenantId } = req.query;
    const match = tenantId ? { tenantId } : {};

    const stats = await Log.aggregate([
      { $match: match },
      {
        $group: {
          _id: {
            level: '$level',
            service: '$service'
          },
          count: { $sum: 1 },
          lastLog: { $max: '$timestamp' }
        }
      },
      {
        $group: {
          _id: '$_id.service',
          levels: {
            $push: {
              level: '$_id.level',
              count: '$count',
              lastLog: '$lastLog'
            }
          }
        }
      }
    ]);

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;