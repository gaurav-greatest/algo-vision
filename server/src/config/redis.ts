import { createClient, RedisClientType } from 'redis';
import { logger } from '../utils/logger';

let client: RedisClientType | null = null;

export async function connectRedis(): Promise<RedisClientType | null> {
  const url = process.env.REDIS_URL;
  if (!url) {
    logger.warn('REDIS_URL not set — caching disabled');
    return null;
  }

  if (client?.isOpen) {
    return client;
  }

  try {
    client = createClient({ url });
    client.on('error', (err) => logger.error('Redis error', { err }));
    await client.connect();
    logger.info('Redis connected');
    return client;
  } catch (err) {
    logger.warn('Redis unavailable — continuing without cache', { err });
    return null;
  }
}

export function getRedis(): RedisClientType | null {
  return client;
}

export async function cacheGet(key: string): Promise<string | null> {
  if (!client?.isOpen) return null;
  return client.get(key);
}

export async function cacheSet(key: string, value: string, ttlSeconds = 3600): Promise<void> {
  if (!client?.isOpen) return;
  await client.setEx(key, ttlSeconds, value);
}

export async function cacheDel(key: string): Promise<void> {
  if (!client?.isOpen) return;
  await client.del(key);
}
