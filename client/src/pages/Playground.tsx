import { useState } from 'react';
import { playgroundApi } from '../services/algorithmService';

const DEFAULT_CODE = `function customSort(arr) {
  const result = [...arr];
  for (let i = 0; i < result.length; i++) {
    for (let j = i + 1; j < result.length; j++) {
      if (result[j] < result[i]) {
        [result[i], result[j]] = [result[j], result[i]];
      }
    }
  }
  return result;
}`;

export default function Playground() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [inputStr, setInputStr] = useState('5, 3, 8, 1, 2');
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(false);

  const run = async () => {
    setLoading(true);
    const input = inputStr.split(',').map((s) => Number(s.trim()));
    const res = await playgroundApi.run(code, input);
    setResult(res.data.data);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Custom Playground</h1>
      <p className="text-slate-400">Write a customSort function and run it safely in the sandbox.</p>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card space-y-3">
          <label className="text-sm text-slate-400">Code</label>
          <textarea value={code} onChange={(e) => setCode(e.target.value)} rows={16} className="input font-mono text-sm" spellCheck={false} />
        </div>
        <div className="space-y-4">
          <div className="card">
            <label className="text-sm text-slate-400">Input</label>
            <input value={inputStr} onChange={(e) => setInputStr(e.target.value)} className="input mt-2 font-mono" />
            <button type="button" onClick={run} disabled={loading} className="btn-primary mt-4 w-full">
              {loading ? 'Running...' : 'Run Code'}
            </button>
          </div>
          {result && (
            <div className="card">
              <h3 className="font-semibold">Output</h3>
              <pre className="mt-2 overflow-auto rounded bg-slate-950 p-4 text-sm text-green-400">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
