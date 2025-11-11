const app = require('./app');
const logger = require('./utils/logger');
const { initializeFirebase } = require('./config/firebase');

const PORT = process.env.PORT || 5000;

// Initialize Firebase
initializeFirebase();

// Start server
const server = app.listen(PORT, () => {
  logger.info(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  logger.info(`API available at http://localhost:${PORT}/api`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Promise Rejection:', err);
  // Close server & exit process
  server.close(() => process.exit(1));
});

module.exports = server;
