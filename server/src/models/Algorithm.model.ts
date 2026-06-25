import mongoose, { Document, Schema } from 'mongoose';

export interface IAlgorithm extends Document {
  slug: string;
  name: string;
  category: 'sorting' | 'graph' | 'tree' | 'linked-list';
  description: string;
  explanation: string;
  pseudocode: string;
  timeComplexity: { best: string; average: string; worst: string };
  spaceComplexity: string;
  advantages: string[];
  disadvantages: string[];
  useCases: string[];
  interviewNotes: string[];
  defaultInput: unknown;
  isActive: boolean;
}

const algorithmSchema = new Schema<IAlgorithm>({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: {
    type: String,
    enum: ['sorting', 'graph', 'tree', 'linked-list'],
    required: true,
  },
  description: { type: String, required: true },
  explanation: { type: String, required: true },
  pseudocode: { type: String, required: true },
  timeComplexity: {
    best: String,
    average: String,
    worst: String,
  },
  spaceComplexity: String,
  advantages: [String],
  disadvantages: [String],
  useCases: [String],
  interviewNotes: [String],
  defaultInput: Schema.Types.Mixed,
  isActive: { type: Boolean, default: true },
});

export const Algorithm = mongoose.model<IAlgorithm>('Algorithm', algorithmSchema);
