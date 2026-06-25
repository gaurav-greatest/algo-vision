import { BaseGenerator, VizResult } from '../base.generator';

class MergeSortGenerator extends BaseGenerator {
  private arr: number[] = [];

  run(input: unknown): VizResult {
    this.arr = [...(input as number[])];
    this.mergeSort(0, this.arr.length - 1);
    return this.finalize(this.arr);
  }

  private mergeSort(left: number, right: number): void {
    if (left >= right) return;
    this.enterRecursion();
    const mid = Math.floor((left + right) / 2);
    this.emit({ type: 'message', text: `Divide [${left}, ${right}] at ${mid}` });
    this.mergeSort(left, mid);
    this.mergeSort(mid + 1, right);
    this.merge(left, mid, right);
    this.exitRecursion();
  }

  private merge(left: number, mid: number, right: number): void {
    const leftArr = this.arr.slice(left, mid + 1);
    const rightArr = this.arr.slice(mid + 1, right + 1);
    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftArr.length && j < rightArr.length) {
      this.emit({ type: 'compare', indices: [k], values: [leftArr[i], rightArr[j]] });
      if (leftArr[i] <= rightArr[j]) {
        this.arr[k] = leftArr[i++];
      } else {
        this.arr[k] = rightArr[j++];
      }
      this.emit({ type: 'overwrite', index: k, value: this.arr[k] });
      k++;
    }

    while (i < leftArr.length) {
      this.arr[k] = leftArr[i++];
      this.emit({ type: 'overwrite', index: k, value: this.arr[k] });
      k++;
    }
    while (j < rightArr.length) {
      this.arr[k] = rightArr[j++];
      this.emit({ type: 'overwrite', index: k, value: this.arr[k] });
      k++;
    }
  }
}

export function mergeSort(input: unknown): VizResult {
  return new MergeSortGenerator().run(input);
}
