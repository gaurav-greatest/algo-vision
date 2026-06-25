import { Visualization } from '../models/Visualization.model';
import { Progress } from '../models/Progress.model';
import { Algorithm } from '../models/Algorithm.model';
import { runAlgorithm } from '../algorithms/registry';
import { ApiError } from '../utils/ApiError';

const SORTING_SLUGS = ['bubble-sort', 'selection-sort', 'insertion-sort', 'merge-sort', 'quick-sort', 'heap-sort'];

function validateInput(slug: string, input: unknown): void {
  if (SORTING_SLUGS.includes(slug)) {
    if (!Array.isArray(input) || input.length === 0 || input.length > 100) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'Sorting input must be an array of 1-100 numbers');
    }
    if (!input.every((n) => typeof n === 'number' && Number.isFinite(n))) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'All array elements must be numbers');
    }
  } else if (slug === 'bfs' || slug === 'dfs') {
    if (typeof input !== 'object' || input === null) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'Graph input must be an object');
    }
    const { nodes, edges, start } = input as Record<string, unknown>;
    if (!Array.isArray(nodes) || !nodes.every((n) => typeof n === 'string')) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'Graph input nodes must be an array of strings');
    }
    if (!Array.isArray(edges) || !edges.every((e) => e && typeof e === 'object' && typeof e.from === 'string' && typeof e.to === 'string')) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'Graph input edges must be an array of {from, to} objects');
    }
    if (typeof start !== 'string') {
      throw new ApiError(400, 'VALIDATION_ERROR', 'Graph input start node must be a string');
    }
    if (!nodes.includes(start)) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'Start node must be one of the graph nodes');
    }
  } else if (slug === 'bst') {
    if (typeof input !== 'object' || input === null) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'BST input must be an object');
    }
    const { values } = input as Record<string, unknown>;
    if (!Array.isArray(values) || values.length === 0 || values.length > 50) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'BST values must be an array of 1-50 numbers');
    }
    if (!values.every((n) => typeof n === 'number' && Number.isFinite(n))) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'All BST values must be numbers');
    }
  }
}

async function updateProgress(userId: string, slug: string, category: string) {
  const progress = await Progress.findOne({ userId });
  if (!progress) return;

  const visited = progress.lastVisited.filter((v) => v.algorithm !== slug);
  visited.unshift({ algorithm: slug, visitedAt: new Date() });
  progress.lastVisited = visited.slice(0, 20);

  if (!progress.completedAlgorithms.includes(slug)) {
    progress.completedAlgorithms.push(slug);
  }

  const categoryKey = category === 'linked-list' ? 'linkedList' : category;
  if (categoryKey in progress.topicProgress) {
    const totalInCategory = await Algorithm.countDocuments({ category, isActive: true });
    const completedInCategory = progress.completedAlgorithms.filter((s) => s.startsWith(category.split('-')[0])).length;
    (progress.topicProgress as Record<string, number>)[categoryKey] = Math.min(
      100,
      Math.round((completedInCategory / Math.max(totalInCategory, 1)) * 100)
    );
  }

  const today = new Date().toDateString();
  const last = progress.streak.lastActiveDate?.toDateString();
  if (last !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    progress.streak.current = last === yesterday.toDateString() ? progress.streak.current + 1 : 1;
    progress.streak.longest = Math.max(progress.streak.longest, progress.streak.current);
    progress.streak.lastActiveDate = new Date();
  }

  await progress.save();
}

export async function createVisualization(
  userId: string | undefined,
  algorithm: string,
  input: unknown,
  options?: Record<string, unknown>,
  persist = true
) {
  validateInput(algorithm, input);
  const result = runAlgorithm(algorithm, input, options);

  const algoMeta = await Algorithm.findOne({ slug: algorithm });
  const category = algoMeta?.category || 'sorting';

  if (!userId || !persist) {
    return { steps: result.steps, statistics: result.statistics, output: result.output, algorithm, category };
  }

  const viz = await Visualization.create({
    userId,
    algorithm,
    category,
    inputData: input,
    steps: result.steps,
    statistics: result.statistics,
  });

  await updateProgress(userId, algorithm, category);

  return {
    id: viz._id,
    steps: result.steps,
    statistics: result.statistics,
    output: result.output,
    algorithm,
    category,
    createdAt: viz.createdAt,
  };
}

export async function getUserVisualizations(userId: string, filters: { algorithm?: string; page?: number; limit?: number }) {
  const page = filters.page || 1;
  const limit = Math.min(filters.limit || 20, 50);
  const query: Record<string, unknown> = { userId };
  if (filters.algorithm) query.algorithm = filters.algorithm;

  const [items, total] = await Promise.all([
    Visualization.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select('-steps'),
    Visualization.countDocuments(query),
  ]);

  return { items, total, page, limit };
}

export async function getVisualizationById(userId: string, id: string) {
  const viz = await Visualization.findOne({ _id: id, userId });
  if (!viz) throw new ApiError(404, 'NOT_FOUND', 'Visualization not found');
  return viz;
}

export async function deleteVisualization(userId: string, id: string) {
  const result = await Visualization.deleteOne({ _id: id, userId });
  if (result.deletedCount === 0) throw new ApiError(404, 'NOT_FOUND', 'Visualization not found');
}

export async function compareAlgorithms(algorithmA: string, algorithmB: string, input: unknown) {
  const resultA = await createVisualization(undefined, algorithmA, input, {}, false);
  const resultB = await createVisualization(undefined, algorithmB, input, {}, false);

  const faster =
    resultA.statistics.executionTimeMs <= resultB.statistics.executionTimeMs ? algorithmA : algorithmB;

  return {
    resultA: { ...resultA, algorithm: algorithmA },
    resultB: { ...resultB, algorithm: algorithmB },
    summary: {
      fasterAlgorithm: faster,
      comparisonDelta: {
        comparisons: resultA.statistics.comparisons - resultB.statistics.comparisons,
        swaps: resultA.statistics.swaps - resultB.statistics.swaps,
        executionTimeMs: resultA.statistics.executionTimeMs - resultB.statistics.executionTimeMs,
      },
    },
  };
}
