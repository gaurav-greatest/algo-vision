import { User } from '../models/User.model';
import { SharedPost } from '../models/SharedPost.model';
import { Visualization } from '../models/Visualization.model';
import { ApiError } from '../utils/ApiError';

export async function listUsers(page = 1, limit = 20) {
  const users = await User.find()
    .select('-password -refreshTokens')
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);
  return users;
}

export async function updateUser(userId: string, data: { role?: string }) {
  if (data.role && !['user', 'admin'].includes(data.role)) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Invalid role');
  }
  const user = await User.findByIdAndUpdate(userId, data, { new: true }).select('-password');
  if (!user) throw new ApiError(404, 'NOT_FOUND', 'User not found');
  return user;
}

export async function listAllPosts(page = 1, limit = 20) {
  return SharedPost.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit);
}

export async function moderatePost(postId: string, isHidden: boolean) {
  const post = await SharedPost.findByIdAndUpdate(postId, { isHidden }, { new: true });
  if (!post) throw new ApiError(404, 'NOT_FOUND', 'Post not found');
  return post;
}

export async function platformAnalytics() {
  const [userCount, vizCount, postCount] = await Promise.all([
    User.countDocuments(),
    Visualization.countDocuments(),
    SharedPost.countDocuments({ visibility: 'public' }),
  ]);
  return { userCount, vizCount, postCount };
}
