import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { User, IUser } from '../models/User.model';
import { Progress } from '../models/Progress.model';
import { ApiError } from '../utils/ApiError';
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  createRefreshTokenEntry,
} from '../utils/jwt';

const SALT_ROUNDS = 12;

function sanitizeUser(user: IUser) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    role: user.role,
    isVerified: user.isVerified,
    createdAt: user.createdAt,
    lastLoginAt: user.lastLoginAt,
  };
}

export async function register(name: string, email: string, password: string) {
  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, 'CONFLICT', 'Email already registered');

  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ name, email, password: hashed });
  await Progress.create({ userId: user._id });

  const refreshEntry = createRefreshTokenEntry();
  user.refreshTokens = [refreshEntry];
  await user.save();

  const accessToken = signAccessToken({ userId: user._id.toString(), role: user.role });
  const refreshToken = signRefreshToken({ userId: user._id.toString(), tokenId: refreshEntry.tokenId });

  return { user: sanitizeUser(user), accessToken, refreshToken };
}

export async function login(email: string, password: string) {
  const user = await User.findOne({ email }).select('+password');
  if (!user) throw new ApiError(401, 'UNAUTHORIZED', 'Invalid credentials');

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new ApiError(401, 'UNAUTHORIZED', 'Invalid credentials');

  user.lastLoginAt = new Date();
  const refreshEntry = createRefreshTokenEntry();
  user.refreshTokens = user.refreshTokens.filter((t) => t.expiresAt > new Date());
  user.refreshTokens.push(refreshEntry);
  await user.save();

  const accessToken = signAccessToken({ userId: user._id.toString(), role: user.role });
  const refreshToken = signRefreshToken({ userId: user._id.toString(), tokenId: refreshEntry.tokenId });

  return { user: sanitizeUser(user), accessToken, refreshToken };
}

export async function refreshAccessToken(refreshToken: string) {
  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw new ApiError(401, 'UNAUTHORIZED', 'Invalid refresh token');
  }

  const user = await User.findById(payload.userId);
  if (!user) throw new ApiError(401, 'UNAUTHORIZED', 'User not found');

  const stored = user.refreshTokens.find((t) => t.tokenId === payload.tokenId && t.expiresAt > new Date());
  if (!stored) throw new ApiError(401, 'UNAUTHORIZED', 'Refresh token revoked');

  const accessToken = signAccessToken({ userId: user._id.toString(), role: user.role });
  return { accessToken };
}

export async function logout(userId: string, tokenId?: string) {
  const user = await User.findById(userId);
  if (!user) return;

  if (tokenId) {
    user.refreshTokens = user.refreshTokens.filter((t) => t.tokenId !== tokenId);
  } else {
    user.refreshTokens = [];
  }
  await user.save();
}

export async function getMe(userId: string) {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, 'NOT_FOUND', 'User not found');
  return sanitizeUser(user);
}

export async function updateProfile(userId: string, data: { name?: string; avatar?: string }) {
  const user = await User.findByIdAndUpdate(userId, data, { new: true });
  if (!user) throw new ApiError(404, 'NOT_FOUND', 'User not found');
  return sanitizeUser(user);
}

export async function changePassword(userId: string, currentPassword: string, newPassword: string) {
  const user = await User.findById(userId).select('+password');
  if (!user) throw new ApiError(404, 'NOT_FOUND', 'User not found');

  const valid = await bcrypt.compare(currentPassword, user.password);
  if (!valid) throw new ApiError(401, 'UNAUTHORIZED', 'Current password is incorrect');

  user.password = await bcrypt.hash(newPassword, SALT_ROUNDS);
  user.refreshTokens = [];
  await user.save();
}

export async function forgotPassword(email: string) {
  const user = await User.findOne({ email });
  if (!user) return { message: 'If that email exists, a reset link was sent' };

  const token = crypto.randomBytes(32).toString('hex');
  user.resetPasswordToken = crypto.createHash('sha256').update(token).digest('hex');
  user.resetPasswordExpires = new Date(Date.now() + 3600000);
  await user.save();

  // In production: send email with token
  return { message: 'If that email exists, a reset link was sent', devToken: process.env.NODE_ENV !== 'production' ? token : undefined };
}

export async function resetPassword(token: string, password: string) {
  const hashed = crypto.createHash('sha256').update(token).digest('hex');
  const user = await User.findOne({
    resetPasswordToken: hashed,
    resetPasswordExpires: { $gt: new Date() },
  });

  if (!user) throw new ApiError(400, 'BAD_REQUEST', 'Invalid or expired reset token');

  user.password = await bcrypt.hash(password, SALT_ROUNDS);
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  user.refreshTokens = [];
  await user.save();

  return { message: 'Password reset successful' };
}
