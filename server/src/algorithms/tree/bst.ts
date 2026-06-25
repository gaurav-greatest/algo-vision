import { BaseGenerator, VizResult } from '../base.generator';

interface TreeNode {
  id: string;
  value: number;
  left?: TreeNode | null;
  right?: TreeNode | null;
}

interface BstInput {
  values: number[];
}

class BstGenerator extends BaseGenerator {
  private root: TreeNode | null = null;

  run(input: unknown): VizResult {
    const { values } = input as BstInput;
    for (const value of values) {
      this.root = this.insert(this.root, value);
    }
    return this.finalize(this.root);
  }

  private insert(node: TreeNode | null, value: number): TreeNode {
    if (!node) {
      const newNode: TreeNode = { id: `n-${value}-${Date.now()}`, value };
      this.emit({ type: 'visit-node', nodeId: newNode.id });
      return newNode;
    }

    this.emit({ type: 'visit-node', nodeId: node.id });
    this.emit({ type: 'compare', indices: [node.value, value], values: [node.value, value] });

    if (value < node.value) {
      node.left = this.insert(node.left ?? null, value);
    } else if (value > node.value) {
      node.right = this.insert(node.right ?? null, value);
    }

    return node;
  }
}

export function bstInsert(input: unknown): VizResult {
  return new BstGenerator().run(input);
}
