export type AnimationEvent =
  | { type: 'compare'; indices: number[]; values?: number[] }
  | { type: 'swap'; indices: number[] }
  | { type: 'overwrite'; index: number; value: number }
  | { type: 'highlight'; indices: number[]; label?: string }
  | { type: 'pivot'; index: number; value: number }
  | { type: 'partition'; left: number; right: number; pivotIndex: number }
  | { type: 'visit-node'; nodeId: string }
  | { type: 'visit-edge'; from: string; to: string; weight?: number }
  | { type: 'rotate'; nodeId: string; direction: 'left' | 'right' }
  | { type: 'pointer'; name: string; nodeId: string }
  | { type: 'message'; text: string };

export interface AlgorithmStatistics {
  executionTimeMs: number;
  comparisons: number;
  swaps: number;
  overwrites: number;
  nodesVisited: number;
  edgesExplored: number;
  rotations: number;
  recursionDepth: number;
  recursionCalls: number;
}

export interface VizResult {
  steps: AnimationEvent[];
  statistics: AlgorithmStatistics;
  output: unknown;
}

export type GeneratorFn = (input: unknown, options?: Record<string, unknown>) => VizResult;

export function emptyStats(): AlgorithmStatistics {
  return {
    executionTimeMs: 0,
    comparisons: 0,
    swaps: 0,
    overwrites: 0,
    nodesVisited: 0,
    edgesExplored: 0,
    rotations: 0,
    recursionDepth: 0,
    recursionCalls: 0,
  };
}

export abstract class BaseGenerator {
  protected steps: AnimationEvent[] = [];
  protected stats: AlgorithmStatistics = emptyStats();
  protected maxRecursionDepth = 0;
  private currentDepth = 0;

  protected emit(event: AnimationEvent): void {
    this.steps.push(event);
    switch (event.type) {
      case 'compare':
        this.stats.comparisons++;
        break;
      case 'swap':
        this.stats.swaps++;
        break;
      case 'overwrite':
        this.stats.overwrites++;
        break;
      case 'rotate':
        this.stats.rotations++;
        break;
      default:
        break;
    }
  }

  protected enterRecursion(): void {
    this.stats.recursionCalls++;
    this.currentDepth++;
    this.maxRecursionDepth = Math.max(this.maxRecursionDepth, this.currentDepth);
  }

  protected exitRecursion(): void {
    this.currentDepth--;
  }

  protected finalize(output: unknown): VizResult {
    this.stats.recursionDepth = this.maxRecursionDepth;
    return { steps: this.steps, statistics: this.stats, output };
  }

  abstract run(input: unknown, options?: Record<string, unknown>): VizResult;
}
