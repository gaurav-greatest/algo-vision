import { motion } from 'framer-motion';
import { useMemo } from 'react';
import { AnimationEvent } from '../../types';

interface Props {
  input: number[];
  steps: AnimationEvent[];
  stepIndex: number;
}

export default function ArrayViz({ input, steps, stepIndex }: Props) {
  const { array, highlights, comparing } = useMemo(() => {
    const arr = [...input];
    const highlightSet = new Set<number>();
    const compareSet = new Set<number>();

    for (let i = 0; i < stepIndex && i < steps.length; i++) {
      const step = steps[i];
      if (step.type === 'swap' && step.indices.length === 2) {
        const [a, b] = step.indices;
        [arr[a], arr[b]] = [arr[b], arr[a]];
      } else if (step.type === 'overwrite') {
        arr[step.index] = step.value;
      } else if (step.type === 'highlight') {
        step.indices.forEach((idx) => highlightSet.add(idx));
      } else if (step.type === 'compare') {
        step.indices.forEach((idx) => compareSet.add(idx));
      } else if (step.type === 'pivot') {
        compareSet.add(step.index);
      }
    }

    return { array: arr, highlights: highlightSet, comparing: compareSet };
  }, [input, steps, stepIndex]);

  const maxVal = Math.max(...array, 1);

  return (
    <div className="flex h-64 items-end justify-center gap-1 rounded-xl border border-slate-800 bg-slate-900/50 p-4">
      {array.map((value, index) => {
        const height = (value / maxVal) * 100;
        const isHighlight = highlights.has(index);
        const isCompare = comparing.has(index);

        return (
          <div key={index} className="flex flex-col items-center gap-1">
            <motion.div
              layout
              animate={{
                height: `${Math.max(height, 8)}%`,
                backgroundColor: isHighlight ? '#22c55e' : isCompare ? '#f59e0b' : '#6366f1',
              }}
              transition={{ duration: 0.2 }}
              className="w-8 min-h-[8px] rounded-t-md"
              title={`${index}: ${value}`}
            />
            <span className="text-xs text-slate-500">{value}</span>
          </div>
        );
      })}
    </div>
  );
}
