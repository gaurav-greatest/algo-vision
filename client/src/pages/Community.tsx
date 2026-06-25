import { useEffect, useState } from 'react';
import { communityApi } from '../services/algorithmService';
import { SharedPost } from '../types';
import PostCard from '../components/community/PostCard';
import LoadingSpinner, { EmptyState } from '../components/shared/LoadingSpinner';
import { useAuth } from '../hooks/useAuth';

export default function Community() {
  const [posts, setPosts] = useState<SharedPost[]>([]);
  const [sort, setSort] = useState<'recent' | 'trending'>('recent');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const load = () => {
    setLoading(true);
    communityApi.list(sort).then((res) => setPosts(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(load, [sort]);

  const handleLike = async (id: string) => {
    if (!user) return;
    await communityApi.like(id);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Community</h1>
        <div className="flex gap-2">
          <button type="button" onClick={() => setSort('recent')} className={sort === 'recent' ? 'btn-primary' : 'btn-secondary'}>Recent</button>
          <button type="button" onClick={() => setSort('trending')} className={sort === 'trending' ? 'btn-primary' : 'btn-secondary'}>Trending</button>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : posts.length === 0 ? (
        <EmptyState title="No posts yet" description="Be the first to share a visualization!" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} onLike={() => handleLike(post._id)} />
          ))}
        </div>
      )}
    </div>
  );
}
