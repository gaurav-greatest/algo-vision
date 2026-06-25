import { BaseGenerator, VizResult } from '../base.generator';

class BubbleSortGenerator extends BaseGenerator {
  run(input: unknown): VizResult {
    const arr = [...(input as number[])];
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        this.emit({ type: 'compare', indices: [j, j + 1], values: [arr[j], arr[j + 1]] });
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          this.emit({ type: 'swap', indices: [j, j + 1] });
        }
      }
      this.emit({ type: 'highlight', indices: [n - i - 1], label: 'sorted' });
    }
    if (n > 0) this.emit({ type: 'highlight', indices: Array.from({ length: n }, (_, i) => i), label: 'sorted' });
    return this.finalize(arr);
  }
}

export function bubbleSort(input: unknown): VizResult {
  return new BubbleSortGenerator().run(input);
}
