import { Progress } from '../models/Progress.model';
import { Visualization } from '../models/Visualization.model';
import { ApiError } from '../utils/ApiError';

export async function getProgress(userId: string) {
  let progress = await Progress.findOne({ userId });
  if (!progress) {
    progress = await Progress.create({ userId });
  }
  return progress;
}

export async function updateProgress(userId: string, data: { completedAlgorithms?: string[]; bookmarks?: string[] }) {
  const progress = await Progress.findOneAndUpdate({ userId }, data, { new: true, upsert: true });
  if (!progress) throw new ApiError(404, 'NOT_FOUND', 'Progress not found');
  return progress;
}

export async function getTrends(userId: string, algorithm?: string) {
  const query: Record<string, unknown> = { userId };
  if (algorithm) query.algorithm = algorithm;

  const viz = await Visualization.find(query)
    .sort({ createdAt: -1 })
    .limit(50)
    .select('algorithm statistics executionTimeMs createdAt inputData');

  return viz.map((v) => ({
    algorithm: v.algorithm,
    inputSize: Array.isArray(v.inputData) ? v.inputData.length : 0,
    executionTimeMs: v.statistics.executionTimeMs,
    comparisons: v.statistics.comparisons,
    swaps: v.statistics.swaps,
    createdAt: v.createdAt,
  }));
}
