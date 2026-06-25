import { Request, Response } from 'express';
import * as algorithmService from '../services/algorithm.service';
import { paramId } from '../utils/params';

export async function list(req: Request, res: Response) {
  const category = req.query.category as string | undefined;
  const algorithms = await algorithmService.listAlgorithms(category);
  res.json({ success: true, data: algorithms });
}

export async function getBySlug(req: Request, res: Response) {
  const algorithm = await algorithmService.getAlgorithmBySlug(paramId(req.params.slug));
  res.json({ success: true, data: algorithm });
}
