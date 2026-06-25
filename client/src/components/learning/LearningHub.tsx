import { Algorithm } from '../../types';

interface Props {
  algorithm: Algorithm;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = ['Explanation', 'Complexity', 'Code', 'Notes'];

export default function LearningHub({ algorithm, activeTab, onTabChange }: Props) {
  return (
    <div className="card">
      <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-800 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              activeTab === tab ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Explanation' && (
        <div className="prose prose-invert max-w-none text-sm leading-relaxed text-slate-300">
          <p>{algorithm.explanation || algorithm.description}</p>
        </div>
      )}

      {activeTab === 'Complexity' && algorithm.timeComplexity && (
        <div className="space-y-3 text-sm">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-slate-800/50 p-3"><p className="text-slate-500">Best</p><p className="font-mono text-green-400">{algorithm.timeComplexity.best}</p></div>
            <div className="rounded-lg bg-slate-800/50 p-3"><p className="text-slate-500">Average</p><p className="font-mono text-yellow-400">{algorithm.timeComplexity.average}</p></div>
            <div className="rounded-lg bg-slate-800/50 p-3"><p className="text-slate-500">Worst</p><p className="font-mono text-red-400">{algorithm.timeComplexity.worst}</p></div>
          </div>
          <p className="text-slate-400">Space: <span className="font-mono text-white">{algorithm.spaceComplexity}</span></p>
          {algorithm.advantages && (
            <div>
              <h4 className="font-medium text-slate-200">Advantages</h4>
              <ul className="mt-1 list-inside list-disc text-slate-400">{algorithm.advantages.map((a) => <li key={a}>{a}</li>)}</ul>
            </div>
          )}
          {algorithm.disadvantages && (
            <div>
              <h4 className="font-medium text-slate-200">Disadvantages</h4>
              <ul className="mt-1 list-inside list-disc text-slate-400">{algorithm.disadvantages.map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          )}
        </div>
      )}

      {activeTab === 'Code' && (
        <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 font-mono text-sm text-green-400">
          {algorithm.pseudocode || 'No pseudocode available.'}
        </pre>
      )}

      {activeTab === 'Notes' && (
        <ul className="space-y-2 text-sm text-slate-300">
          {algorithm.interviewNotes?.map((note) => (
            <li key={note} className="rounded-lg border border-slate-800 bg-slate-800/30 px-3 py-2">💡 {note}</li>
          )) || <p className="text-slate-500">No interview notes yet.</p>}
        </ul>
      )}
    </div>
  );
}
