import { BaseGenerator, VizResult } from '../base.generator';

class HeapSortGenerator extends BaseGenerator {
  private arr: number[] = [];

  run(input: unknown): VizResult {
    this.arr = [...(input as number[])];
    const n = this.arr.length;

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      this.heapify(n, i);
    }

    for (let i = n - 1; i > 0; i--) {
      [this.arr[0], this.arr[i]] = [this.arr[i], this.arr[0]];
      this.emit({ type: 'swap', indices: [0, i] });
      this.emit({ type: 'highlight', indices: [i], label: 'sorted' });
      this.heapify(i, 0);
    }
    return this.finalize(this.arr);
  }

  private heapify(n: number, i: number): void {
    this.enterRecursion();
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < n) {
      this.emit({ type: 'compare', indices: [left, largest], values: [this.arr[left], this.arr[largest]] });
      if (this.arr[left] > this.arr[largest]) largest = left;
    }
    if (right < n) {
      this.emit({ type: 'compare', indices: [right, largest], values: [this.arr[right], this.arr[largest]] });
      if (this.arr[right] > this.arr[largest]) largest = right;
    }

    if (largest !== i) {
      [this.arr[i], this.arr[largest]] = [this.arr[largest], this.arr[i]];
      this.emit({ type: 'swap', indices: [i, largest] });
      this.heapify(n, largest);
    }
    this.exitRecursion();
  }
}

export function heapSort(input: unknown): VizResult {
  return new HeapSortGenerator().run(input);
}
