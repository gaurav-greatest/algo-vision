import { Note } from '../models/Note.model';

export async function getNoteByUserAndSlug(userId: string, algorithmSlug: string) {
  return Note.findOne({ userId, algorithmSlug });
}

export async function upsertNote(userId: string, algorithmSlug: string, content: string) {
  return Note.findOneAndUpdate(
    { userId, algorithmSlug },
    { content },
    { upsert: true, new: true, runValidators: true }
  );
}
