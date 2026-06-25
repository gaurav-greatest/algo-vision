import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import * as progressService from '../services/progress.service';

export async function get(req: AuthRequest, res: Response) {
  const progress = await progressService.getProgress(req.user!.userId);
  res.json({ success: true, data: progress });
}

export async function update(req: AuthRequest, res: Response) {
  const progress = await progressService.updateProgress(req.user!.userId, req.body);
  res.json({ success: true, data: progress });
}

export async function trends(req: AuthRequest, res: Response) {
  const trends = await progressService.getTrends(req.user!.userId, req.query.algorithm as string);
  res.json({ success: true, data: trends });
}
