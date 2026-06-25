import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { algorithmApi, visualizationApi } from '../services/algorithmService';
import { Algorithm } from '../types';
import { setVizResult } from '../redux/slices/vizSlice';
import { RootState } from '../redux/store';
import ArrayViz from '../components/viz/ArrayViz';
import PlaybackControls from '../components/viz/PlaybackControls';
import StatsPanel from '../components/viz/StatsPanel';
import LearningHub from '../components/learning/LearningHub';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import { useAuth } from '../hooks/useAuth';

export default function AlgorithmDetail() {
  const { slug } = useParams();
  const [algorithm, setAlgorithm] = useState<Algorithm | null>(null);
  const [inputStr, setInputStr] = useState('');
  const [activeTab, setActiveTab] = useState('Explanation');
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const { current, stepIndex } = useSelector((s: RootState) => s.viz);
  const { user } = useAuth();

  useEffect(() => {
    if (!slug) return;
    algorithmApi.getBySlug(slug).then((res) => {
      const algo = res.data.data;
      setAlgorithm(algo);
      if (Array.isArray(algo.defaultInput)) {
        setInputStr(algo.defaultInput.join(', '));
      } else if (algo.category === 'tree' && algo.defaultInput && typeof algo.defaultInput === 'object' && 'values' in algo.defaultInput) {
        setInputStr((algo.defaultInput as { values: number[] }).values.join(', '));
      } else if (algo.defaultInput) {
        setInputStr(JSON.stringify(algo.defaultInput, null, 2));
      }
    });
  }, [slug]);

  const runViz = async () => {
    if (!slug || !algorithm) return;
    setError('');
    setRunning(true);
    try {
      let input: unknown;
      if (algorithm.category === 'sorting') {
        const nums = inputStr.split(',').map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n));
        if (nums.length === 0) throw new Error('Enter comma-separated numbers');
        input = nums;
      } else if (algorithm.category === 'tree') {
        const nums = inputStr.split(',').map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n));
        if (nums.length === 0) throw new Error('Enter comma-separated numbers');
        input = { values: nums };
      } else {
        try {
          input = JSON.parse(inputStr);
        } catch {
          throw new Error('Enter a valid JSON object for graph input');
        }
      }

      const res = await visualizationApi.create({ algorithm: slug, input, persist: !!user });
      dispatch(setVizResult(res.data.data));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to run visualization');
    } finally {
      setRunning(false);
    }
  };

  if (!algorithm) return <LoadingSpinner />;

  const inputArray = inputStr.split(',').map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n));

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase text-brand-400">{algorithm.category}</p>
        <h1 className="text-3xl font-bold text-white">{algorithm.name}</h1>
        <p className="mt-2 text-slate-400">{algorithm.description}</p>
      </div>

      <div className="card space-y-4">
        <label className="block text-sm text-slate-400">
          {algorithm.category === 'graph' ? 'Input (JSON graph object)' : 'Input (comma-separated numbers)'}
        </label>
        {algorithm.category === 'graph' ? (
          <textarea
            value={inputStr}
            onChange={(e) => setInputStr(e.target.value)}
            className="input font-mono text-sm"
            rows={8}
            spellCheck={false}
          />
        ) : (
          <input
            type="text"
            value={inputStr}
            onChange={(e) => setInputStr(e.target.value)}
            className="input font-mono"
          />
        )}
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button type="button" onClick={runViz} disabled={running} className="btn-primary">
          {running ? 'Running...' : 'Run Visualization'}
        </button>
      </div>

      {current && algorithm.category === 'sorting' && (
        <>
          <ArrayViz input={inputArray} steps={current.steps} stepIndex={stepIndex} />
          <PlaybackControls totalSteps={current.steps.length} />
          <StatsPanel stats={current.statistics} />
        </>
      )}

      {current && algorithm.category !== 'sorting' && (
        <div className="card">
          <StatsPanel stats={current.statistics} />
          <pre className="mt-4 overflow-auto rounded bg-slate-950 p-4 text-sm text-green-400">
            {JSON.stringify(current.output, null, 2)}
          </pre>
        </div>
      )}

      <LearningHub algorithm={algorithm} activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
