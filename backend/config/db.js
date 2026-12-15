import mongoose from 'mongoose';
import { env } from './env.js';

let cachedConnectionPromise = null;

export const connectDB = async () => {
  if (!env.mongoUri) {
    throw new Error('MONGODB_URI is not defined. Configure it in backend/.env or environment variables.');
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  mongoose.set('strictQuery', true);

  if (!cachedConnectionPromise) {
    cachedConnectionPromise = mongoose
      .connect(env.mongoUri, {
        serverSelectionTimeoutMS: 10000,
      })
      .then((conn) => conn)
      .catch((error) => {
        cachedConnectionPromise = null;
        throw error;
      });
  }

  return cachedConnectionPromise;
};

export const disconnectDB = async () => {
  cachedConnectionPromise = null;
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
};
