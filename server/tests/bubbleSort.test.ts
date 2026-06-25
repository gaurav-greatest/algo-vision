import { bubbleSort } from '../src/algorithms/sorting/bubbleSort';

describe('Bubble Sort', () => {
  it('sorts an array and tracks comparisons', () => {
    const result = bubbleSort([3, 1, 2]);
    expect(result.output).toEqual([1, 2, 3]);
    expect(result.statistics.comparisons).toBeGreaterThan(0);
    expect(result.steps.length).toBeGreaterThan(0);
  });

  it('handles single element', () => {
    const result = bubbleSort([42]);
    expect(result.output).toEqual([42]);
  });
});
