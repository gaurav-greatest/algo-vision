import mongoose, { Document, Schema } from 'mongoose';

export interface IProgress extends Document {
  userId: mongoose.Types.ObjectId;
  completedAlgorithms: string[];
  topicProgress: {
    sorting: number;
    graph: number;
    tree: number;
    linkedList: number;
  };
  bookmarks: mongoose.Types.ObjectId[];
  savedPostIds: mongoose.Types.ObjectId[];
  lastVisited: { algorithm: string; visitedAt: Date }[];
  streak: { current: number; longest: number; lastActiveDate?: Date };
  updatedAt: Date;
}

const progressSchema = new Schema<IProgress>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', unique: true, required: true },
    completedAlgorithms: { type: [String], default: [] },
    topicProgress: {
      sorting: { type: Number, default: 0 },
      graph: { type: Number, default: 0 },
      tree: { type: Number, default: 0 },
      linkedList: { type: Number, default: 0 },
    },
    bookmarks: [{ type: Schema.Types.ObjectId, ref: 'Algorithm' }],
    savedPostIds: [{ type: Schema.Types.ObjectId, ref: 'SharedPost' }],
    lastVisited: [
      {
        algorithm: String,
        visitedAt: Date,
      },
    ],
    streak: {
      current: { type: Number, default: 0 },
      longest: { type: Number, default: 0 },
      lastActiveDate: Date,
    },
  },
  { timestamps: { createdAt: false, updatedAt: true } }
);

export const Progress = mongoose.model<IProgress>('Progress', progressSchema);
