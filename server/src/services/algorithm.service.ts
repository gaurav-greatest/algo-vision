import { Algorithm } from '../models/Algorithm.model';
import { cacheGet, cacheSet } from '../config/redis';
import { ApiError } from '../utils/ApiError';

export async function listAlgorithms(category?: string) {
  const cacheKey = category ? `algorithms:category:${category}` : 'algorithms:all';
  const cached = await cacheGet(cacheKey);
  if (cached) return JSON.parse(cached);

  const filter: Record<string, unknown> = { isActive: true };
  if (category) filter.category = category;

  const algorithms = await Algorithm.find(filter).select('-explanation -pseudocode').sort({ category: 1, name: 1 });
  await cacheSet(cacheKey, JSON.stringify(algorithms), 3600);
  return algorithms;
}

export async function getAlgorithmBySlug(slug: string) {
  const cacheKey = `algorithms:slug:${slug}`;
  const cached = await cacheGet(cacheKey);
  if (cached) return JSON.parse(cached);

  const algorithm = await Algorithm.findOne({ slug, isActive: true });
  if (!algorithm) throw new ApiError(404, 'NOT_FOUND', 'Algorithm not found');

  await cacheSet(cacheKey, JSON.stringify(algorithm), 3600);
  return algorithm;
}
