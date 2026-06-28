import { api, ApiResponse } from './api';
import { Algorithm, VizResult } from '../types';

export const algorithmApi = {
  list: (category?: string) =>
    api.get<ApiResponse<Algorithm[]>>('/algorithms', { params: category ? { category } : {} }),
  getBySlug: (slug: string) => api.get<ApiResponse<Algorithm>>(`/algorithms/${slug}`),
};

export const visualizationApi = {
  create: (data: { algorithm: string; input: unknown; persist?: boolean }) =>
    api.post<ApiResponse<VizResult>>('/visualizations', data),
  list: (params?: { algorithm?: string; page?: number }) =>
    api.get('/visualizations', { params }),
  getById: (id: string) => api.get<ApiResponse<VizResult>>(`/visualizations/${id}`),
  delete: (id: string) => api.delete(`/visualizations/${id}`),
  compare: (data: { algorithmA: string; algorithmB: string; input: unknown }) =>
    api.post('/visualizations/compare', data),
};

export const progressApi = {
  get: () => api.get('/progress'),
  update: (data: unknown) => api.put('/progress', data),
  trends: (algorithm?: string) => api.get('/progress/trends', { params: { algorithm } }),
};

export const communityApi = {
  list: (sort?: string) => api.get('/posts', { params: { sort } }),
  getById: (id: string) => api.get(`/posts/${id}`),
  create: (data: unknown) => api.post('/posts', data),
  like: (id: string) => api.post(`/posts/${id}/like`),
  comment: (id: string, text: string) => api.post(`/posts/${id}/comment`, { text }),
};

export const playgroundApi = {
  run: (code: string, input: unknown) => api.post('/playground/run', { code, input }),
};

export const adminApi = {
  users: () => api.get('/admin/users'),
  analytics: () => api.get('/admin/analytics'),
  posts: () => api.get('/admin/posts'),
  moderatePost: (id: string, isHidden: boolean) => api.patch(`/admin/posts/${id}`, { isHidden }),
};

export const noteApi = {
  get: (slug: string) => api.get<ApiResponse<{ algorithmSlug: string; content: string }>>(`/notes/${slug}`),
  save: (slug: string, content: string) => api.put<ApiResponse<{ algorithmSlug: string; content: string }>>(`/notes/${slug}`, { content }),
};
