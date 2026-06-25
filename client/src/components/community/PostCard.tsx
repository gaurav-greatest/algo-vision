import { SharedPost } from '../../types';
import { Link } from 'react-router-dom';

interface Props {
  post: SharedPost;
  onLike?: () => void;
}

export default function PostCard({ post, onLike }: Props) {
  return (
    <article className="card transition hover:border-brand-500/50">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Link to={`/community/${post._id}`} className="text-lg font-semibold text-white hover:text-brand-400">
            {post.title}
          </Link>
          <p className="mt-1 text-sm text-slate-400">{post.algorithm} · n={post.inputSize}</p>
        </div>
        <button type="button" onClick={onLike} className="text-sm text-slate-400 hover:text-pink-400">
          ♥ {post.likeCount}
        </button>
      </div>
      <p className="mt-3 text-sm text-slate-300 line-clamp-2">{post.description || 'No description.'}</p>
      <p className="mt-3 text-xs text-slate-500">by {post.userId?.name || 'Anonymous'}</p>
    </article>
  );
}
