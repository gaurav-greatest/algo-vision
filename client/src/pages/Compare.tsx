import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { algorithmApi, visualizationApi } from '../services/algorithmService';
import { Algorithm } from '../types';
import { setCompareResults } from '../redux/slices/vizSlice';
import { RootState } from '../redux/store';
import ArrayViz from '../components/viz/ArrayViz';
import StatsPanel from '../components/viz/StatsPanel';
import LoadingSpinner from '../components/shared/LoadingSpinner';

export default function Compare() {
  const [algorithms, setAlgorithms] = useState<Algorithm[]>([]);
  const [loadingAlgos, setLoadingAlgos] = useState(true);
  const [algoA, setAlgoA] = useState('bubble-sort');
  const [algoB, setAlgoB] = useState('merge-sort');
  const [inputStr, setInputStr] = useState('64, 34, 25, 12, 22, 11, 90');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<Record<string, unknown> | null>(null);
  const dispatch = useDispatch();
  const { compareA, compareB } = useSelector((s: RootState) => s.viz);

  useEffect(() => {
    setLoadingAlgos(true);
    algorithmApi.list('sorting')
      .then((res) => setAlgorithms(res.data.data))
      .catch((err) => console.error(err))
      .finally(() => setLoadingAlgos(false));
  }, []);

  const runCompare = async () => {
    setLoading(true);
    const input = inputStr.split(',').map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n));
    const res = await visualizationApi.compare({ algorithmA: algoA, algorithmB: algoB, input });
    const { resultA, resultB, summary: s } = res.data.data;
    dispatch(setCompareResults({
      a: { algorithm: resultA.algorithm, steps: resultA.steps, statistics: resultA.statistics, output: resultA.output },
      b: { algorithm: resultB.algorithm, steps: resultB.steps, statistics: resultB.statistics, output: resultB.output },
    }));
    setSummary(s);
    setLoading(false);
  };

  const input = inputStr.split(',').map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Compare Algorithms</h1>

      <div className="card grid gap-4 md:grid-cols-3">
        <select
          value={algoA}
          onChange={(e) => setAlgoA(e.target.value)}
          className="input"
          disabled={loadingAlgos || algorithms.length === 0}
        >
          {loadingAlgos ? (
            <option className="bg-slate-800 text-slate-100">Loading algorithms...</option>
          ) : algorithms.length === 0 ? (
            <option className="bg-slate-800 text-slate-100">No algorithms found</option>
          ) : (
            algorithms.map((a) => (
              <option key={a.slug} value={a.slug} className="bg-slate-800 text-slate-100">
                {a.name}
              </option>
            ))
          )}
        </select>
        <select
          value={algoB}
          onChange={(e) => setAlgoB(e.target.value)}
          className="input"
          disabled={loadingAlgos || algorithms.length === 0}
        >
          {loadingAlgos ? (
            <option className="bg-slate-800 text-slate-100">Loading algorithms...</option>
          ) : algorithms.length === 0 ? (
            <option className="bg-slate-800 text-slate-100">No algorithms found</option>
          ) : (
            algorithms.map((a) => (
              <option key={a.slug} value={a.slug} className="bg-slate-800 text-slate-100">
                {a.name}
              </option>
            ))
          )}
        </select>
        <input value={inputStr} onChange={(e) => setInputStr(e.target.value)} className="input font-mono" />
        <button type="button" onClick={runCompare} disabled={loading} className="btn-primary md:col-span-3">
          {loading ? 'Comparing...' : 'Run Comparison'}
        </button>
      </div>

      {loading && <LoadingSpinner />}

      {compareA && compareB && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="mb-2 font-semibold text-brand-400">{compareA.algorithm}</h3>
            <ArrayViz input={input} steps={compareA.steps} stepIndex={compareA.steps.length} />
            <div className="mt-4"><StatsPanel stats={compareA.statistics} /></div>
          </div>
          <div>
            <h3 className="mb-2 font-semibold text-emerald-400">{compareB.algorithm}</h3>
            <ArrayViz input={input} steps={compareB.steps} stepIndex={compareB.steps.length} />
            <div className="mt-4"><StatsPanel stats={compareB.statistics} /></div>
          </div>
        </div>
      )}

      {summary && (
        <div className="card">
          <h3 className="font-semibold">Summary</h3>
          <pre className="mt-2 text-sm text-slate-300">{JSON.stringify(summary, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
