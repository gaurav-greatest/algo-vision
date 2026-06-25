import { useEffect, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { nextStep, setPlaying } from '../redux/slices/vizSlice';

export function useVizPlayback() {
  const dispatch = useDispatch();
  const { current, stepIndex, playing, speed } = useSelector((s: RootState) => s.viz);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (playing && current) {
      intervalRef.current = window.setInterval(() => {
        if (stepIndex >= current.steps.length) {
          dispatch(setPlaying(false));
        } else {
          dispatch(nextStep());
        }
      }, 500 / speed);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [playing, speed, stepIndex, current, dispatch]);

  const togglePlay = useCallback(() => {
    dispatch(setPlaying(!playing));
  }, [dispatch, playing]);

  return { current, stepIndex, playing, speed, togglePlay };
}
