const fs = require('fs');
const { Transform } = require('stream');
const Log = require('../models/Log');

class LogProcessor extends Transform {
  constructor(options = {}) {
    super({ objectMode: true });
    this.tenantId = options.tenantId;
    this.service = options.service;
  }

  _transform(chunk, encoding, callback) {
    try {
      const line = chunk.toString().trim();
      if (!line) return callback();

      // Parse log line - assuming format: [timestamp] level: message
      const logRegex = /^\[(.+?)\]\s+(\w+):\s+(.+)$/;
      const match = line.match(logRegex);

      if (match) {
        const [, timestamp, level, message] = match;
        const logEntry = {
          timestamp: new Date(timestamp),
          level: level.toLowerCase(),
          service: this.service,
          message,
          tenantId: this.tenantId,
          metadata: {}
        };
        this.push(logEntry);
      } else {
        // Fallback for unstructured logs
        const logEntry = {
          timestamp: new Date(),
          level: 'info',
          service: this.service,
          message: line,
          tenantId: this.tenantId,
          metadata: {}
        };
        this.push(logEntry);
      }
    } catch (error) {
      console.error('Error processing log line:', error);
    }
    callback();
  }
}

const processLogFile = (filePath, options) => {
  return new Promise((resolve, reject) => {
    const processor = new LogProcessor(options);
    const logs = [];

    fs.createReadStream(filePath)
      .pipe(require('split')()) // Assuming split package, but can use built-in
      .pipe(processor)
      .on('data', (log) => logs.push(log))
      .on('end', async () => {
        try {
          await Log.insertMany(logs);
          resolve(logs.length);
        } catch (error) {
          reject(error);
        }
      })
      .on('error', reject);
  });
};

module.exports = { LogProcessor, processLogFile };