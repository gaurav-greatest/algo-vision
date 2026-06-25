import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { algorithmApi } from '../services/algorithmService';
import { Algorithm } from '../types';
import LoadingSpinner from '../components/shared/LoadingSpinner';

const categories = ['all', 'sorting', 'graph', 'tree', 'linked-list'];

export default function AlgorithmCatalog() {
  const [algorithms, setAlgorithms] = useState<Algorithm[]>([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    algorithmApi
      .list(category === 'all' ? undefined : category)
      .then((res) => setAlgorithms(res.data.data))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Algorithm Catalog</h1>
        <p className="mt-1 text-slate-400">Explore interactive learning modules</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`rounded-lg px-4 py-2 text-sm capitalize ${category === c ? 'bg-brand-600 text-white' : 'bg-slate-800 text-slate-400'}`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {algorithms.map((algo) => (
            <Link key={algo.slug} to={`/algorithms/${algo.slug}`} className="card transition hover:border-brand-500/50">
              <span className="text-xs uppercase tracking-wide text-brand-400">{algo.category}</span>
              <h3 className="mt-1 text-lg font-semibold text-white">{algo.name}</h3>
              <p className="mt-2 text-sm text-slate-400 line-clamp-2">{algo.description}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
