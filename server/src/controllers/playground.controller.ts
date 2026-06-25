import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { runSandbox } from '../services/sandbox.service';

export async function run(req: AuthRequest, res: Response) {
  const { code, input } = req.body;
  const result = runSandbox(code, input);
  res.json({ success: true, data: result });
}
