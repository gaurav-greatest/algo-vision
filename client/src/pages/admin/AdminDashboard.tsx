import { useEffect, useState } from 'react';
import { adminApi } from '../../services/algorithmService';
import LoadingSpinner from '../../components/shared/LoadingSpinner';

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState<Record<string, number> | null>(null);
  const [users, setUsers] = useState<unknown[]>([]);
  const [posts, setPosts] = useState<unknown[]>([]);

  useEffect(() => {
    Promise.all([adminApi.analytics(), adminApi.users(), adminApi.posts()]).then(([a, u, p]) => {
      setAnalytics(a.data.data);
      setUsers(u.data.data);
      setPosts(p.data.data);
    });
  }, []);

  if (!analytics) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-3">
        {Object.entries(analytics).map(([key, value]) => (
          <div key={key} className="card">
            <p className="text-sm text-slate-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
            <p className="text-3xl font-bold text-white">{value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="font-semibold">Users ({users.length})</h3>
        <pre className="mt-2 max-h-48 overflow-auto text-xs text-slate-400">{JSON.stringify(users, null, 2)}</pre>
      </div>

      <div className="card">
        <h3 className="font-semibold">Posts ({posts.length})</h3>
        <pre className="mt-2 max-h-48 overflow-auto text-xs text-slate-400">{JSON.stringify(posts, null, 2)}</pre>
      </div>
    </div>
  );
}
