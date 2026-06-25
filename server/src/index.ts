import 'dotenv/config';
import { createApp } from './app';
import { connectDB } from './config/db';
import { connectRedis } from './config/redis';
import { logger } from './utils/logger';

async function bootstrap() {
  await connectDB();
  await connectRedis();

  const app = createApp();
  const port = process.env.PORT || 5000;

  app.listen(port, () => {
    logger.info(`AlgoVision API running on port ${port}`);
    logger.info(`Swagger docs at http://localhost:${port}/api/docs`);
  });
}

bootstrap().catch((err) => {
  logger.error('Failed to start server', { err });
  process.exit(1);
});
