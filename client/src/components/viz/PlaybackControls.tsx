import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { setStepIndex, setPlaying, setSpeed, nextStep, prevStep } from '../../redux/slices/vizSlice';

interface Props {
  totalSteps: number;
}

export default function PlaybackControls({ totalSteps }: Props) {
  const dispatch = useDispatch();
  const { stepIndex, playing, speed } = useSelector((s: RootState) => s.viz);

  return (
    <div className="card mt-4 space-y-4">
      <input
        type="range"
        min={0}
        max={totalSteps}
        value={stepIndex}
        onChange={(e) => dispatch(setStepIndex(Number(e.target.value)))}
        className="w-full accent-brand-500"
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button type="button" onClick={() => dispatch(prevStep())} className="btn-secondary text-sm">Prev</button>
          <button type="button" onClick={() => dispatch(setPlaying(!playing))} className="btn-primary text-sm">
            {playing ? 'Pause' : 'Play'}
          </button>
          <button type="button" onClick={() => dispatch(nextStep())} className="btn-secondary text-sm">Next</button>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <span>Step {stepIndex} / {totalSteps}</span>
          <label className="flex items-center gap-2">
            Speed
            <select
              value={speed}
              onChange={(e) => dispatch(setSpeed(Number(e.target.value)))}
              className="rounded border border-slate-700 bg-slate-800 px-2 py-1 text-slate-100"
            >
              <option value={0.5} className="bg-slate-800 text-slate-100">0.5x</option>
              <option value={1} className="bg-slate-800 text-slate-100">1x</option>
              <option value={2} className="bg-slate-800 text-slate-100">2x</option>
              <option value={4} className="bg-slate-800 text-slate-100">4x</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
