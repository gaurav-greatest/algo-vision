import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import * as noteService from '../services/note.service';
import { paramId } from '../utils/params';

export async function getNote(req: AuthRequest, res: Response) {
  const slug = paramId(req.params.slug);
  const note = await noteService.getNoteByUserAndSlug(req.user!.userId, slug);
  res.json({ success: true, data: note || { algorithmSlug: slug, content: '' } });
}

export async function saveNote(req: AuthRequest, res: Response) {
  const slug = paramId(req.params.slug);
  const { content } = req.body;
  const note = await noteService.upsertNote(req.user!.userId, slug, content || '');
  res.json({ success: true, data: note });
}
