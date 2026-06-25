import mongoose, { Document, Schema } from 'mongoose';

export interface IComment {
  userId: mongoose.Types.ObjectId;
  text: string;
  createdAt: Date;
}

export interface ISharedPost extends Document {
  userId: mongoose.Types.ObjectId;
  visualizationId?: mongoose.Types.ObjectId;
  title: string;
  algorithm: string;
  description: string;
  inputSize: number;
  performanceSummary: Record<string, unknown>;
  likes: mongoose.Types.ObjectId[];
  likeCount: number;
  comments: IComment[];
  visibility: 'public' | 'private';
  reportCount: number;
  isHidden: boolean;
  createdAt: Date;
}

const commentSchema = new Schema<IComment>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, required: true, maxlength: 500 },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const sharedPostSchema = new Schema<ISharedPost>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  visualizationId: { type: Schema.Types.ObjectId, ref: 'Visualization' },
  title: { type: String, required: true, trim: true },
  algorithm: { type: String, required: true },
  description: { type: String, default: '' },
  inputSize: { type: Number, default: 0 },
  performanceSummary: { type: Schema.Types.Mixed, default: {} },
  likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  likeCount: { type: Number, default: 0 },
  comments: [commentSchema],
  visibility: { type: String, enum: ['public', 'private'], default: 'public' },
  reportCount: { type: Number, default: 0 },
  isHidden: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

sharedPostSchema.index({ visibility: 1, likeCount: -1 });
sharedPostSchema.index({ createdAt: -1 });

export const SharedPost = mongoose.model<ISharedPost>('SharedPost', sharedPostSchema);
