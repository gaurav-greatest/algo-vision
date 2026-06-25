import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import * as adminService from '../services/admin.service';
import { paramId } from '../utils/params';

export async function users(req: AuthRequest, res: Response) {
  const data = await adminService.listUsers(Number(req.query.page) || 1);
  res.json({ success: true, data });
}

export async function updateUser(req: AuthRequest, res: Response) {
  const user = await adminService.updateUser(paramId(req.params.id), req.body);
  res.json({ success: true, data: user });
}

export async function posts(req: AuthRequest, res: Response) {
  const data = await adminService.listAllPosts(Number(req.query.page) || 1);
  res.json({ success: true, data });
}

export async function moderatePost(req: AuthRequest, res: Response) {
  const post = await adminService.moderatePost(paramId(req.params.id), req.body.isHidden);
  res.json({ success: true, data: post });
}

export async function analytics(req: AuthRequest, res: Response) {
  const data = await adminService.platformAnalytics();
  res.json({ success: true, data });
}
