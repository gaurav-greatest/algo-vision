import { GeneratorFn } from './base.generator';
import { bubbleSort } from './sorting/bubbleSort';
import { selectionSort } from './sorting/selectionSort';
import { insertionSort } from './sorting/insertionSort';
import { mergeSort } from './sorting/mergeSort';
import { quickSort } from './sorting/quickSort';
import { heapSort } from './sorting/heapSort';
import { bfs } from './graph/bfs';
import { dfs } from './graph/dfs';
import { bstInsert } from './tree/bst';
import { ApiError } from '../utils/ApiError';

const registry = new Map<string, GeneratorFn>();

function register(slug: string, fn: GeneratorFn): void {
  registry.set(slug, fn);
}

register('bubble-sort', bubbleSort);
register('selection-sort', selectionSort);
register('insertion-sort', insertionSort);
register('merge-sort', mergeSort);
register('quick-sort', quickSort);
register('heap-sort', heapSort);
register('bfs', bfs);
register('dfs', dfs);
register('bst', bstInsert);

export function getGenerator(slug: string): GeneratorFn {
  const fn = registry.get(slug);
  if (!fn) {
    throw new ApiError(404, 'NOT_FOUND', `Algorithm "${slug}" not found`);
  }
  return fn;
}

export function listRegisteredSlugs(): string[] {
  return Array.from(registry.keys());
}

export function runAlgorithm(slug: string, input: unknown, options?: Record<string, unknown>) {
  const start = performance.now();
  const generator = getGenerator(slug);
  const result = generator(input, options);
  result.statistics.executionTimeMs = Math.round(performance.now() - start);
  return result;
}
