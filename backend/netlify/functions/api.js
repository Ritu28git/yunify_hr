import serverless from 'serverless-http';
import app from '../../app.js';
import { connectDB } from '../../config/db.js';
import { requireEnv } from '../../config/env.js';

const serverlessHandler = serverless(app);

export const handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;
  requireEnv(['MONGODB_URI', 'JWT_SECRET']);
  await connectDB();
  return serverlessHandler(event, context);
};
