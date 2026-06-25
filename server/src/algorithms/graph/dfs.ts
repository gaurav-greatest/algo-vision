import { BaseGenerator, VizResult } from '../base.generator';

interface GraphInput {
  nodes: string[];
  edges: { from: string; to: string; weight?: number }[];
  start: string;
}

class DfsGenerator extends BaseGenerator {
  private adj = new Map<string, string[]>();
  private visited = new Set<string>();
  private order: string[] = [];

  run(input: unknown): VizResult {
    const { nodes, edges, start } = input as GraphInput;
    nodes.forEach((n) => this.adj.set(n, []));
    edges.forEach(({ from, to }) => {
      this.adj.get(from)?.push(to);
      this.adj.get(to)?.push(from);
    });

    this.dfs(start);
    return this.finalize({ order: this.order, visited: Array.from(this.visited) });
  }

  private dfs(node: string): void {
    if (this.visited.has(node)) return;
    this.enterRecursion();
    this.visited.add(node);
    this.order.push(node);
    this.stats.nodesVisited++;
    this.emit({ type: 'visit-node', nodeId: node });

    for (const neighbor of this.adj.get(node) || []) {
      this.stats.edgesExplored++;
      this.emit({ type: 'visit-edge', from: node, to: neighbor });
      if (!this.visited.has(neighbor)) this.dfs(neighbor);
    }
    this.exitRecursion();
  }
}

export function dfs(input: unknown): VizResult {
  return new DfsGenerator().run(input);
}
