import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import * as authService from '../services/auth.service';
import { verifyRefreshToken } from '../utils/jwt';

const REFRESH_COOKIE = 'refreshToken';

function setRefreshCookie(res: Response, token: string) {
  res.cookie(REFRESH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

export async function register(req: AuthRequest, res: Response) {
  const { name, email, password } = req.body;
  const result = await authService.register(name, email, password);
  setRefreshCookie(res, result.refreshToken);
  res.status(201).json({ success: true, data: { user: result.user, accessToken: result.accessToken } });
}

export async function login(req: AuthRequest, res: Response) {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  setRefreshCookie(res, result.refreshToken);
  res.json({ success: true, data: { user: result.user, accessToken: result.accessToken } });
}

export async function logout(req: AuthRequest, res: Response) {
  const refreshToken = req.cookies?.[REFRESH_COOKIE];
  if (req.user) {
    let tokenId: string | undefined;
    if (refreshToken) {
      try {
        tokenId = verifyRefreshToken(refreshToken).tokenId;
      } catch {
        // ignore
      }
    }
    await authService.logout(req.user.userId, tokenId);
  }
  res.clearCookie(REFRESH_COOKIE);
  res.json({ success: true, data: { message: 'Logged out' } });
}

export async function refreshToken(req: AuthRequest, res: Response) {
  const token = req.cookies?.[REFRESH_COOKIE];
  if (!token) {
    res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Refresh token required' } });
    return;
  }
  const result = await authService.refreshAccessToken(token);
  res.json({ success: true, data: result });
}

export async function me(req: AuthRequest, res: Response) {
  const user = await authService.getMe(req.user!.userId);
  res.json({ success: true, data: user });
}

export async function updateProfile(req: AuthRequest, res: Response) {
  const user = await authService.updateProfile(req.user!.userId, req.body);
  res.json({ success: true, data: user });
}

export async function changePassword(req: AuthRequest, res: Response) {
  const { currentPassword, newPassword } = req.body;
  await authService.changePassword(req.user!.userId, currentPassword, newPassword);
  res.clearCookie(REFRESH_COOKIE);
  res.json({ success: true, data: { message: 'Password updated' } });
}

export async function forgotPassword(req: AuthRequest, res: Response) {
  const result = await authService.forgotPassword(req.body.email);
  res.json({ success: true, data: result });
}

export async function resetPassword(req: AuthRequest, res: Response) {
  const result = await authService.resetPassword(req.body.token, req.body.password);
  res.json({ success: true, data: result });
}
