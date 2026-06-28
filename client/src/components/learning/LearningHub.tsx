import { useEffect, useState } from 'react';
import { Algorithm } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import { noteApi } from '../../services/algorithmService';

interface Props {
  algorithm: Algorithm;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = ['Explanation', 'Complexity', 'Code', 'Notes'];

export default function LearningHub({ algorithm, activeTab, onTabChange }: Props) {
  const { user } = useAuth();
  const [personalNote, setPersonalNote] = useState('');
  const [loadingNote, setLoadingNote] = useState(false);
  const [savingNote, setSavingNote] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    if (activeTab === 'Notes' && user) {
      setLoadingNote(true);
      noteApi
        .get(algorithm.slug)
        .then((res) => {
          setPersonalNote(res.data.data?.content || '');
        })
        .catch(() => {})
        .finally(() => setLoadingNote(false));
    }
  }, [activeTab, algorithm.slug, user]);

  const handleSaveNote = async () => {
    if (!user) return;
    setSavingNote(true);
    setSaveMessage('');
    try {
      await noteApi.save(algorithm.slug, personalNote);
      setSaveMessage('Note saved successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    } catch {
      setSaveMessage('Failed to save note.');
    } finally {
      setSavingNote(false);
    }
  };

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
            <div className="rounded-lg bg-slate-800/50 p-3">
              <p className="text-slate-500">Best</p>
              <p className="font-mono text-green-400">{algorithm.timeComplexity.best}</p>
            </div>
            <div className="rounded-lg bg-slate-800/50 p-3">
              <p className="text-slate-500">Average</p>
              <p className="font-mono text-yellow-400">{algorithm.timeComplexity.average}</p>
            </div>
            <div className="rounded-lg bg-slate-800/50 p-3">
              <p className="text-slate-500">Worst</p>
              <p className="font-mono text-red-400">{algorithm.timeComplexity.worst}</p>
            </div>
          </div>
          <p className="text-slate-400">
            Space: <span className="font-mono text-white">{algorithm.spaceComplexity}</span>
          </p>
          {algorithm.advantages && (
            <div>
              <h4 className="font-medium text-slate-200">Advantages</h4>
              <ul className="mt-1 list-inside list-disc text-slate-400">
                {algorithm.advantages.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          )}
          {algorithm.disadvantages && (
            <div>
              <h4 className="font-medium text-slate-200">Disadvantages</h4>
              <ul className="mt-1 list-inside list-disc text-slate-400">
                {algorithm.disadvantages.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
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
        <div className="space-y-6">
          <div>
            <h3 className="mb-3 text-base font-semibold text-white flex items-center gap-2">
              <span>💡</span> Interview & Educational Notes
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {algorithm.interviewNotes?.map((note) => (
                <li key={note} className="rounded-lg border border-slate-800 bg-slate-800/30 px-3 py-2.5 leading-relaxed">
                  • {note}
                </li>
              )) || <p className="text-slate-500">No interview notes available for this section.</p>}
            </ul>
          </div>

          <div className="border-t border-slate-800 pt-4">
            <h3 className="mb-2 text-base font-semibold text-white flex items-center gap-2">
              <span>📝</span> My Personal Section Notes
            </h3>
            {user ? (
              <div className="space-y-3">
                {loadingNote ? (
                  <p className="text-sm text-slate-500">Loading your personal notes...</p>
                ) : (
                  <>
                    <textarea
                      value={personalNote}
                      onChange={(e) => setPersonalNote(e.target.value)}
                      placeholder="Write your personal study notes, edge cases, or observations for this algorithm section..."
                      rows={4}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-200 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                    />
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={handleSaveNote}
                        disabled={savingNote}
                        className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-500 disabled:opacity-50"
                      >
                        {savingNote ? 'Saving...' : 'Save Note'}
                      </button>
                      {saveMessage && (
                        <span className={`text-sm ${saveMessage.includes('successfully') ? 'text-green-400' : 'text-red-400'}`}>
                          {saveMessage}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4 text-center text-sm text-slate-400">
                Sign in to create, edit, and persist your personal study notes for this section.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
