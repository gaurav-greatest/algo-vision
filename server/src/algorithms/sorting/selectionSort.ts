import { BaseGenerator, VizResult } from '../base.generator';

class SelectionSortGenerator extends BaseGenerator {
  run(input: unknown): VizResult {
    const arr = [...(input as number[])];
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      this.emit({ type: 'highlight', indices: [i], label: 'current' });

      for (let j = i + 1; j < n; j++) {
        this.emit({ type: 'compare', indices: [minIdx, j], values: [arr[minIdx], arr[j]] });
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
          this.emit({ type: 'highlight', indices: [minIdx], label: 'min' });
        }
      }

      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        this.emit({ type: 'swap', indices: [i, minIdx] });
      }
      this.emit({ type: 'highlight', indices: [i], label: 'sorted' });
    }
    return this.finalize(arr);
  }
}

export function selectionSort(input: unknown): VizResult {
  return new SelectionSortGenerator().run(input);
}
