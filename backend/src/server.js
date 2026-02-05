const express = require('express');
const cors = require('cors');
const config = require('./config');
const dashboardRoutes = require('./routes/dashboard');

const app = express();

// Middleware
app.use(cors()); // Enable CORS for Angular frontend
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        service: 'RH Dashboard API'
    });
});

// API routes
// API routes
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/jobs', require('./routes/jobs'));

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: err.message
    });
});

// Start server
const PORT = config.port;
const server = app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log(`🚀 RH Dashboard API Server running on port ${PORT}`);
    console.log(`📍 Health check: http://localhost:${PORT}/health`);
    console.log(`📊 Dashboard API: http://localhost:${PORT}/api/dashboard`);
    console.log('='.repeat(50));
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully...');
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('\nSIGINT received, shutting down gracefully...');
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});

module.exports = app;
