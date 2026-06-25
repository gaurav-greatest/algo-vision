import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import * as communityService from '../services/community.service';
import { paramId } from '../utils/params';

export async function create(req: AuthRequest, res: Response) {
  const post = await communityService.createPost(req.user!.userId, req.body);
  res.status(201).json({ success: true, data: post });
}

export async function list(req: AuthRequest, res: Response) {
  const sort = (req.query.sort as 'trending' | 'recent') || 'recent';
  const posts = await communityService.listPosts(sort, Number(req.query.page) || 1);
  res.json({ success: true, data: posts });
}

export async function getById(req: AuthRequest, res: Response) {
  const post = await communityService.getPost(paramId(req.params.id));
  res.json({ success: true, data: post });
}

export async function like(req: AuthRequest, res: Response) {
  const post = await communityService.toggleLike(req.user!.userId, paramId(req.params.id));
  res.json({ success: true, data: post });
}

export async function comment(req: AuthRequest, res: Response) {
  const post = await communityService.addComment(req.user!.userId, paramId(req.params.id), req.body.text);
  res.json({ success: true, data: post });
}

export async function report(req: AuthRequest, res: Response) {
  const post = await communityService.reportPost(paramId(req.params.id));
  res.json({ success: true, data: post });
}
