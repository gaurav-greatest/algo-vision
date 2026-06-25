import { BaseGenerator, VizResult } from '../base.generator';

interface GraphInput {
  nodes: string[];
  edges: { from: string; to: string; weight?: number }[];
  start: string;
}

class BfsGenerator extends BaseGenerator {
  run(input: unknown): VizResult {
    const { nodes, edges, start } = input as GraphInput;
    const adj = new Map<string, string[]>();
    nodes.forEach((n) => adj.set(n, []));
    edges.forEach(({ from, to }) => {
      adj.get(from)?.push(to);
      adj.get(to)?.push(from);
    });

    const visited = new Set<string>();
    const queue = [start];
    const order: string[] = [];

    while (queue.length) {
      const node = queue.shift()!;
      if (visited.has(node)) continue;
      visited.add(node);
      order.push(node);
      this.stats.nodesVisited++;
      this.emit({ type: 'visit-node', nodeId: node });

      for (const neighbor of adj.get(node) || []) {
        this.stats.edgesExplored++;
        this.emit({ type: 'visit-edge', from: node, to: neighbor });
        if (!visited.has(neighbor)) queue.push(neighbor);
      }
    }

    return this.finalize({ order, visited: Array.from(visited) });
  }
}

export function bfs(input: unknown): VizResult {
  return new BfsGenerator().run(input);
}
