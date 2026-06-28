import mongoose, { Document, Schema } from 'mongoose';

export interface INote extends Document {
  userId: mongoose.Types.ObjectId;
  algorithmSlug: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

const noteSchema = new Schema<INote>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    algorithmSlug: { type: String, required: true, index: true },
    content: { type: String, default: '' },
  },
  { timestamps: true }
);

noteSchema.index({ userId: 1, algorithmSlug: 1 }, { unique: true });

export const Note = mongoose.model<INote>('Note', noteSchema);
