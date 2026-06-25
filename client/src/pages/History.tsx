import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { visualizationApi } from '../services/algorithmService';
import LoadingSpinner, { EmptyState } from '../components/shared/LoadingSpinner';

interface HistoryItem {
  _id: string;
  algorithm: string;
  statistics: { executionTimeMs: number; comparisons: number; swaps: number };
  createdAt: string;
  inputData: number[];
}

export default function History() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    visualizationApi.list(filter ? { algorithm: filter } : {}).then((res) => {
      setItems(res.data.data.items || []);
    }).finally(() => setLoading(false));
  }, [filter]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Visualization History</h1>
        <input placeholder="Filter by algorithm slug" value={filter} onChange={(e) => setFilter(e.target.value)} className="input max-w-xs" />
      </div>

      {items.length === 0 ? (
        <EmptyState title="No history yet" description="Run visualizations while logged in to save them here." action={<Link to="/algorithms" className="btn-primary">Explore algorithms</Link>} />
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item._id} className="card flex flex-wrap items-center justify-between gap-4">
              <div>
                <Link to={`/algorithms/${item.algorithm}`} className="font-semibold text-brand-400">{item.algorithm}</Link>
                <p className="text-sm text-slate-400">{new Date(item.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex gap-4 text-sm text-slate-300">
                <span>{item.statistics.executionTimeMs} ms</span>
                <span>{item.statistics.comparisons} comparisons</span>
                <span>{item.statistics.swaps} swaps</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
