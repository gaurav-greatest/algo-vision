import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import * as vizService from '../services/visualization.service';
import { paramId } from '../utils/params';

export async function create(req: AuthRequest, res: Response) {
  const { algorithm, input, options, persist = true } = req.body;
  const result = await vizService.createVisualization(req.user?.userId, algorithm, input, options, persist && !!req.user);
  res.status(201).json({ success: true, data: result });
}

export async function list(req: AuthRequest, res: Response) {
  const result = await vizService.getUserVisualizations(req.user!.userId, {
    algorithm: req.query.algorithm as string,
    page: Number(req.query.page) || 1,
    limit: Number(req.query.limit) || 20,
  });
  res.json({ success: true, data: result });
}

export async function getById(req: AuthRequest, res: Response) {
  const viz = await vizService.getVisualizationById(req.user!.userId, paramId(req.params.id));
  res.json({ success: true, data: viz });
}

export async function remove(req: AuthRequest, res: Response) {
  await vizService.deleteVisualization(req.user!.userId, paramId(req.params.id));
  res.json({ success: true, data: { message: 'Deleted' } });
}

export async function compare(req: AuthRequest, res: Response) {
  const { algorithmA, algorithmB, input } = req.body;
  const result = await vizService.compareAlgorithms(algorithmA, algorithmB, input);
  res.json({ success: true, data: result });
}
