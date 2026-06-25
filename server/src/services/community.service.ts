import { SharedPost } from '../models/SharedPost.model';
import { Visualization } from '../models/Visualization.model';
import { cacheGet, cacheSet, cacheDel } from '../config/redis';
import { ApiError } from '../utils/ApiError';

export async function createPost(
  userId: string,
  data: { title: string; algorithm: string; description?: string; visualizationId?: string; visibility?: string }
) {
  let performanceSummary = {};
  let inputSize = 0;

  if (data.visualizationId) {
    const viz = await Visualization.findOne({ _id: data.visualizationId, userId });
    if (viz) {
      performanceSummary = viz.statistics;
      inputSize = Array.isArray(viz.inputData) ? viz.inputData.length : 0;
    }
  }

  const post = await SharedPost.create({
    userId,
    visualizationId: data.visualizationId,
    title: data.title,
    algorithm: data.algorithm,
    description: data.description || '',
    inputSize,
    performanceSummary,
    visibility: data.visibility === 'private' ? 'private' : 'public',
  });

  await cacheDel('posts:trending');
  return post;
}

export async function listPosts(sort: 'trending' | 'recent' = 'recent', page = 1, limit = 20) {
  const cacheKey = sort === 'trending' ? 'posts:trending' : '';
  if (cacheKey) {
    const cached = await cacheGet(cacheKey);
    if (cached) return JSON.parse(cached);
  }

  const query = { visibility: 'public', isHidden: false };
  const posts = await SharedPost.find(query)
    .sort(sort === 'trending' ? { likeCount: -1 } : { createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .populate('userId', 'name avatar');

  if (cacheKey) await cacheSet(cacheKey, JSON.stringify(posts), 300);
  return posts;
}

export async function getPost(id: string) {
  const post = await SharedPost.findById(id).populate('userId', 'name avatar');
  if (!post || post.isHidden) throw new ApiError(404, 'NOT_FOUND', 'Post not found');
  return post;
}

export async function toggleLike(userId: string, postId: string) {
  const post = await SharedPost.findById(postId);
  if (!post) throw new ApiError(404, 'NOT_FOUND', 'Post not found');

  const idx = post.likes.findIndex((id) => id.toString() === userId);
  if (idx >= 0) {
    post.likes.splice(idx, 1);
    post.likeCount = Math.max(0, post.likeCount - 1);
  } else {
    post.likes.push(userId as unknown as import('mongoose').Types.ObjectId);
    post.likeCount += 1;
  }
  await post.save();
  await cacheDel('posts:trending');
  return post;
}

export async function addComment(userId: string, postId: string, text: string) {
  const post = await SharedPost.findById(postId);
  if (!post) throw new ApiError(404, 'NOT_FOUND', 'Post not found');

  post.comments.push({ userId: userId as unknown as import('mongoose').Types.ObjectId, text, createdAt: new Date() });
  await post.save();
  return post;
}

export async function reportPost(postId: string) {
  const post = await SharedPost.findByIdAndUpdate(postId, { $inc: { reportCount: 1 } }, { new: true });
  if (!post) throw new ApiError(404, 'NOT_FOUND', 'Post not found');
  return post;
}
