import { Progress } from '../../types';

interface Props {
  progress: Progress;
}

const topics = [
  { key: 'sorting', label: 'Sorting', color: 'bg-brand-500' },
  { key: 'graph', label: 'Graphs', color: 'bg-emerald-500' },
  { key: 'tree', label: 'Trees', color: 'bg-amber-500' },
  { key: 'linkedList', label: 'Linked Lists', color: 'bg-pink-500' },
] as const;

export default function TopicProgress({ progress }: Props) {
  return (
    <div className="card space-y-4">
      <h3 className="text-lg font-semibold">Topic Progress</h3>
      {topics.map(({ key, label, color }) => {
        const value = progress.topicProgress[key] ?? 0;
        return (
          <div key={key}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-slate-300">{label}</span>
              <span className="text-slate-500">{value}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-800">
              <div className={`h-full ${color} transition-all`} style={{ width: `${value}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function StreakBadge({ streak }: { streak: Progress['streak'] }) {
  return (
    <div className="card flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/20 text-2xl">🔥</div>
      <div>
        <p className="text-2xl font-bold text-white">{streak.current} day streak</p>
        <p className="text-sm text-slate-400">Longest: {streak.longest} days</p>
      </div>
    </div>
  );
}
