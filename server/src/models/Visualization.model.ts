import mongoose, { Document, Schema } from 'mongoose';

export interface IStatistics {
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

export interface IVisualization extends Document {
  userId: mongoose.Types.ObjectId;
  algorithm: string;
  category: string;
  inputData: unknown;
  steps: unknown[];
  statistics: IStatistics;
  isPublic: boolean;
  createdAt: Date;
}

const statisticsSchema = new Schema<IStatistics>(
  {
    executionTimeMs: { type: Number, default: 0 },
    comparisons: { type: Number, default: 0 },
    swaps: { type: Number, default: 0 },
    overwrites: { type: Number, default: 0 },
    nodesVisited: { type: Number, default: 0 },
    edgesExplored: { type: Number, default: 0 },
    rotations: { type: Number, default: 0 },
    recursionDepth: { type: Number, default: 0 },
    recursionCalls: { type: Number, default: 0 },
  },
  { _id: false }
);

const visualizationSchema = new Schema<IVisualization>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  algorithm: { type: String, required: true },
  category: String,
  inputData: Schema.Types.Mixed,
  steps: [Schema.Types.Mixed],
  statistics: { type: statisticsSchema, default: () => ({}) },
  isPublic: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now, index: true },
});

visualizationSchema.index({ userId: 1, createdAt: -1 });
visualizationSchema.index({ userId: 1, algorithm: 1 });

export const Visualization = mongoose.model<IVisualization>('Visualization', visualizationSchema);
