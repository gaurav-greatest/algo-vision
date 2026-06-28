export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
  isVerified: boolean;
  createdAt?: string;
  lastLoginAt?: string;
}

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

export type AnimationEvent =
  | { type: 'compare'; indices: number[]; values?: number[] }
  | { type: 'swap'; indices: number[] }
  | { type: 'overwrite'; index: number; value: number }
  | { type: 'highlight'; indices: number[]; label?: string }
  | { type: 'pivot'; index: number; value: number }
  | { type: 'partition'; left: number; right: number; pivotIndex: number }
  | { type: 'visit-node'; nodeId: string }
  | { type: 'visit-edge'; from: string; to: string; weight?: number }
  | { type: 'message'; text: string };

export interface Algorithm {
  _id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  explanation?: string;
  pseudocode?: string;
  timeComplexity?: { best: string; average: string; worst: string };
  spaceComplexity?: string;
  advantages?: string[];
  disadvantages?: string[];
  useCases?: string[];
  interviewNotes?: string[];
  defaultInput?: unknown;
}

export interface VizResult {
  id?: string;
  algorithm: string;
  category?: string;
  steps: AnimationEvent[];
  statistics: AlgorithmStatistics;
  output: unknown;
  createdAt?: string;
}

export interface Progress {
  completedAlgorithms: string[];
  topicProgress: { sorting: number; graph: number; tree: number; linkedList: number };
  lastVisited: { algorithm: string; visitedAt: string }[];
  streak: { current: number; longest: number };
}

export interface SharedPost {
  _id: string;
  title: string;
  algorithm: string;
  description: string;
  likeCount: number;
  inputSize: number;
  performanceSummary: Record<string, unknown>;
  userId: { name: string; avatar?: string };
  createdAt: string;
}

export interface UserNote {
  _id?: string;
  algorithmSlug: string;
  content: string;
  updatedAt?: string;
}
