import { BaseGenerator, VizResult } from '../base.generator';

class QuickSortGenerator extends BaseGenerator {
  private arr: number[] = [];

  run(input: unknown): VizResult {
    this.arr = [...(input as number[])];
    this.quickSort(0, this.arr.length - 1);
    return this.finalize(this.arr);
  }

  private quickSort(low: number, high: number): void {
    if (low < high) {
      this.enterRecursion();
      const pivotIndex = this.partition(low, high);
      this.quickSort(low, pivotIndex - 1);
      this.quickSort(pivotIndex + 1, high);
      this.exitRecursion();
    }
  }

  private partition(low: number, high: number): number {
    const pivot = this.arr[high];
    this.emit({ type: 'pivot', index: high, value: pivot });
    let i = low - 1;

    for (let j = low; j < high; j++) {
      this.emit({ type: 'compare', indices: [j, high], values: [this.arr[j], pivot] });
      if (this.arr[j] < pivot) {
        i++;
        if (i !== j) {
          [this.arr[i], this.arr[j]] = [this.arr[j], this.arr[i]];
          this.emit({ type: 'swap', indices: [i, j] });
        }
      }
    }

    if (i + 1 !== high) {
      [this.arr[i + 1], this.arr[high]] = [this.arr[high], this.arr[i + 1]];
      this.emit({ type: 'swap', indices: [i + 1, high] });
    }

    const pivotIndex = i + 1;
    this.emit({ type: 'partition', left: low, right: high, pivotIndex });
    return pivotIndex;
  }
}

export function quickSort(input: unknown): VizResult {
  return new QuickSortGenerator().run(input);
}
