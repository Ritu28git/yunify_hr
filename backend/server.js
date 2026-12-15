import app from './app.js';
import { env, requireEnv } from './config/env.js';
import { connectDB, disconnectDB } from './config/db.js';

const startServer = async () => {
  requireEnv(['MONGODB_URI', 'JWT_SECRET']);
  await connectDB();
  console.log('MongoDB connection established.');

  const server = app.listen(env.port, () => {
    console.log(`Yunify backend API listening on port ${env.port} (${env.nodeEnv})`);
  });

  const shutdown = async (signal) => {
    console.log(`Received ${signal}. Shutting down gracefully...`);
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

startServer().catch((error) => {
  console.error('Failed to start Yunify backend server:', error.message);
  process.exit(1);
});
