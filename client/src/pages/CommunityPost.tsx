import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { communityApi } from '../services/algorithmService';
import { useAuth } from '../hooks/useAuth';
import LoadingSpinner from '../components/shared/LoadingSpinner';

export default function CommunityPost() {
  const { id } = useParams();
  const [post, setPost] = useState<Record<string, unknown> | null>(null);
  const [comment, setComment] = useState('');
  const { user } = useAuth();

  const load = () => {
    communityApi.getById(id!).then((res) => setPost(res.data.data));
  };

  useEffect(load, [id]);

  const submitComment = async () => {
    if (!user || !comment.trim()) return;
    await communityApi.comment(id!, comment);
    setComment('');
    load();
  };

  if (!post) return <LoadingSpinner />;

  const comments = (post.comments as { text: string; createdAt: string }[]) || [];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="card">
        <h1 className="text-2xl font-bold">{post.title as string}</h1>
        <p className="mt-2 text-slate-400">{post.algorithm as string}</p>
        <p className="mt-4 text-slate-300">{post.description as string}</p>
      </div>

      <div className="card">
        <h3 className="font-semibold">Comments ({comments.length})</h3>
        {user && (
          <div className="mt-4 flex gap-2">
            <input value={comment} onChange={(e) => setComment(e.target.value)} className="input" placeholder="Add a comment..." />
            <button type="button" onClick={submitComment} className="btn-primary">Post</button>
          </div>
        )}
        <ul className="mt-4 space-y-3">
          {comments.map((c, i) => (
            <li key={i} className="rounded-lg bg-slate-800/50 px-3 py-2 text-sm">{c.text}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
