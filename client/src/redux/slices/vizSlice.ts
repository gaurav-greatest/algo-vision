import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AlgorithmStatistics, VizResult } from '../../types';

interface VizState {
  current: VizResult | null;
  stepIndex: number;
  playing: boolean;
  speed: number;
  compareA: VizResult | null;
  compareB: VizResult | null;
}

const initialState: VizState = {
  current: null,
  stepIndex: 0,
  playing: false,
  speed: 1,
  compareA: null,
  compareB: null,
};

const vizSlice = createSlice({
  name: 'viz',
  initialState,
  reducers: {
    setVizResult(state, action: PayloadAction<VizResult>) {
      state.current = action.payload;
      state.stepIndex = 0;
      state.playing = false;
    },
    setStepIndex(state, action: PayloadAction<number>) {
      if (state.current) {
        state.stepIndex = Math.max(0, Math.min(action.payload, state.current.steps.length));
      }
    },
    nextStep(state) {
      if (state.current && state.stepIndex < state.current.steps.length) {
        state.stepIndex += 1;
      }
    },
    prevStep(state) {
      if (state.stepIndex > 0) state.stepIndex -= 1;
    },
    setPlaying(state, action: PayloadAction<boolean>) {
      state.playing = action.payload;
    },
    setSpeed(state, action: PayloadAction<number>) {
      state.speed = action.payload;
    },
    setCompareResults(state, action: PayloadAction<{ a: VizResult; b: VizResult }>) {
      state.compareA = action.payload.a;
      state.compareB = action.payload.b;
      state.stepIndex = 0;
    },
    resetViz(state) {
      state.current = null;
      state.stepIndex = 0;
      state.playing = false;
      state.compareA = null;
      state.compareB = null;
    },
    updateStats(state, action: PayloadAction<Partial<AlgorithmStatistics>>) {
      if (state.current) {
        state.current.statistics = { ...state.current.statistics, ...action.payload };
      }
    },
  },
});

export const { setVizResult, setStepIndex, nextStep, prevStep, setPlaying, setSpeed, setCompareResults, resetViz } =
  vizSlice.actions;
export default vizSlice.reducer;
