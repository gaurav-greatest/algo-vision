import { AlgorithmStatistics } from '../../types';

interface Props {
  stats: AlgorithmStatistics;
}

export default function StatsPanel({ stats }: Props) {
  const items = [
    { label: 'Runtime', value: `${stats.executionTimeMs} ms` },
    { label: 'Comparisons', value: stats.comparisons },
    { label: 'Swaps', value: stats.swaps },
    { label: 'Overwrites', value: stats.overwrites },
    { label: 'Recursion depth', value: stats.recursionDepth },
    { label: 'Nodes visited', value: stats.nodesVisited },
  ].filter((i) => i.value !== 0 && i.value !== '0 ms');

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
          <p className="text-xs text-slate-500">{item.label}</p>
          <p className="text-lg font-semibold text-white">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
