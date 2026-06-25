import { BaseGenerator, VizResult } from '../base.generator';

class InsertionSortGenerator extends BaseGenerator {
  run(input: unknown): VizResult {
    const arr = [...(input as number[])];
    const n = arr.length;

    for (let i = 1; i < n; i++) {
      const key = arr[i];
      let j = i - 1;
      this.emit({ type: 'highlight', indices: [i], label: 'key' });

      while (j >= 0) {
        this.emit({ type: 'compare', indices: [j, j + 1], values: [arr[j], key] });
        if (arr[j] > key) {
          arr[j + 1] = arr[j];
          this.emit({ type: 'overwrite', index: j + 1, value: arr[j] });
          j--;
        } else {
          break;
        }
      }
      arr[j + 1] = key;
      this.emit({ type: 'overwrite', index: j + 1, value: key });
    }
    return this.finalize(arr);
  }
}

export function insertionSort(input: unknown): VizResult {
  return new InsertionSortGenerator().run(input);
}
