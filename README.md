# Log Pipeline

A comprehensive logging pipeline that processes logs from multiple services using Unix pipes and filters, stores them in MongoDB with efficient indexing, and provides an Express web dashboard for visualization. Features Node.js streams for handling massive log files without loading into memory, Git-based schema change tracking, and Unix UID-based tenant isolation.

## Features

- **Log Processing**: CLI tool that parses logs using Unix pipes and redirection
- **Stream Processing**: Node.js streams handle large log files without memory overflow
- **MongoDB Storage**: Efficient storage with indexing by timestamp and severity
- **Express Dashboard**: Web interface for log visualization
- **Multi-tenant Isolation**: Unix UID-based isolation to prevent cross-tenant data leakage
- **Schema Tracking**: Git-tracked JSON schemas for log format evolution

## Prerequisites

- Node.js (v14+)
- MongoDB
- Unix-like system (for UID isolation, not supported on Windows)

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up MongoDB connection in `.env`:
   ```
   MONGO_URI=mongodb://localhost:27017/logpipeline
   ```

## Usage

### CLI Log Parsing

Parse a log file:
```bash
npm run cli parse /path/to/logfile.log --service myapp --tenant tenant1
```

Use with Unix pipes:
```bash
tail -f /var/log/myapp.log | npm run cli pipe --service myapp --tenant tenant1
```

Filter logs with pipes:
```bash
grep "ERROR" /var/log/myapp.log | npm run cli pipe --service myapp --tenant tenant1
```

### Web Dashboard

Start the server:
```bash
npm start
```

Visit `http://localhost:3000` for the dashboard.

### API Endpoints

- `GET /api/logs` - Retrieve logs with filtering
- `GET /api/logs/stats` - Get log statistics

## Schema Tracking

Log schemas are stored in `schemas/` directory and tracked via Git. To update schema:

1. Modify `schemas/log-schema.json`
2. Commit changes: `git commit -m "Update log schema"`

## Tenant Isolation

On Unix systems, processes run with tenant-specific UIDs to ensure data isolation. On Windows, isolation is simulated but not enforced.

## Development

```bash
npm run dev  # Start with nodemon
npm test     # Run tests
```