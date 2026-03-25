#!/usr/bin/env node

const { Command } = require('commander');
const { processLogFile } = require('../utils/logProcessor');
const { runAsTenant } = require('../utils/tenantIsolation');
const connectDB = require('../config/database');

const program = new Command();

program
  .name('log-parser')
  .description('Parse and store logs from multiple services')
  .version('1.0.0');

program
  .command('parse <file>')
  .description('Parse a log file and store in MongoDB')
  .option('-s, --service <service>', 'Service name', 'unknown')
  .option('-t, --tenant <tenantId>', 'Tenant ID', 'default')
  .action(async (file, options) => {
    await connectDB();

    try {
      const count = await processLogFile(file, {
        service: options.service,
        tenantId: options.tenantId
      });
      console.log(`Processed ${count} log entries`);
    } catch (error) {
      console.error('Error processing file:', error);
      process.exit(1);
    }
  });

program
  .command('pipe')
  .description('Read from stdin (for Unix pipes) and store logs')
  .option('-s, --service <service>', 'Service name', 'unknown')
  .option('-t, --tenant <tenantId>', 'Tenant ID', 'default')
  .action(async (options) => {
    await connectDB();

    const { LogProcessor } = require('../utils/logProcessor');
    const processor = new LogProcessor({
      service: options.service,
      tenantId: options.tenantId
    });

    process.stdin
      .pipe(require('split')())
      .pipe(processor)
      .on('data', async (log) => {
        try {
          await new (require('../models/Log'))(log).save();
        } catch (error) {
          console.error('Error saving log:', error);
        }
      })
      .on('end', () => {
        console.log('Finished processing piped logs');
        process.exit(0);
      })
      .on('error', (error) => {
        console.error('Error processing piped logs:', error);
        process.exit(1);
      });
  });

program.parse();