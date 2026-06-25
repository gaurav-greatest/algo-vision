import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAuth } from '../hooks/useAuth';
import { fetchProgress } from '../redux/slices/progressSlice';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import TopicProgress, { StreakBadge } from '../components/dashboard/TopicProgress';
import LoadingSpinner, { EmptyState } from '../components/shared/LoadingSpinner';

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const { user } = useAuth();
  const { data: progress, loading } = useSelector((s: RootState) => s.progress);

  useEffect(() => {
    dispatch(fetchProgress());
  }, [dispatch]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Welcome back, {user?.name}</h1>
        <p className="mt-1 text-slate-400">Continue your learning journey</p>
      </div>

      {progress ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <TopicProgress progress={progress} />
          <StreakBadge streak={progress.streak} />
        </div>
      ) : (
        <EmptyState title="No progress yet" description="Run your first visualization to start tracking." action={<Link to="/algorithms" className="btn-primary">Browse algorithms</Link>} />
      )}

      {progress && progress.completedAlgorithms.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold">Completed ({progress.completedAlgorithms.length})</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {progress.completedAlgorithms.map((slug) => (
              <Link key={slug} to={`/algorithms/${slug}`} className="rounded-full bg-brand-600/20 px-3 py-1 text-sm text-brand-300">{slug}</Link>
            ))}
          </div>
        </div>
      )}

      {progress && progress.lastVisited.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold">Recently viewed</h3>
          <ul className="mt-3 space-y-2">
            {progress.lastVisited.slice(0, 5).map((v) => (
              <li key={v.algorithm}>
                <Link to={`/algorithms/${v.algorithm}`} className="text-brand-400 hover:underline">{v.algorithm}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
