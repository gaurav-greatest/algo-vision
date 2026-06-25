import { ApiError } from '../utils/ApiError';

const FORBIDDEN = ['require', 'import', 'eval', 'Function', 'process', 'global', 'child_process', '__dirname', '__filename'];

export function runSandbox(code: string, input: unknown): { output: unknown; stats: Record<string, number>; error?: string } {
  if (code.length > 5000) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Code exceeds 5000 character limit');
  }

  for (const word of FORBIDDEN) {
    if (code.includes(word)) {
      throw new ApiError(400, 'VALIDATION_ERROR', `Forbidden identifier: ${word}`);
    }
  }

  const start = performance.now();
  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function('input', `"use strict";\n${code}\nreturn typeof customSort === 'function' ? customSort(input) : input;`);
    const output = fn(input);
    const elapsed = Math.round(performance.now() - start);

    if (elapsed > 3000) {
      throw new ApiError(408, 'TIMEOUT', 'Execution exceeded time limit');
    }

    return {
      output,
      stats: { executionTimeMs: elapsed },
    };
  } catch (err) {
    return {
      output: null,
      stats: { executionTimeMs: Math.round(performance.now() - start) },
      error: err instanceof Error ? err.message : 'Execution failed',
    };
  }
}
