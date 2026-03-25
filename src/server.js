const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const connectDB = require('../config/database');
const logRoutes = require('../routes/logs');
const { setTenantContext } = require('../utils/tenantIsolation');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// Routes
app.use('/api/logs', logRoutes);

// Dashboard route
app.get('/', (req, res) => {
  res.render('dashboard');
});

// Real-time log streaming
io.on('connection', (socket) => {
  console.log('Client connected');

  socket.on('subscribe', (tenantId) => {
    // Set tenant context for this connection
    setTenantContext(tenantId);

    // In a real app, you might stream logs in real-time
    socket.join(`tenant-${tenantId}`);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer().catch(console.error);

module.exports = app;