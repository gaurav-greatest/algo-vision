import 'dotenv/config';
import { createApp } from '../server/src/app';
import { connectDB } from '../server/src/config/db';
import { connectRedis } from '../server/src/config/redis';

const app = createApp();

export default async function handler(req: any, res: any) {
  try {
    await connectDB();
    await connectRedis();
  } catch (err) {
    console.error('Failed to initialize connections:', err);
  }
  return app(req, res);
}
