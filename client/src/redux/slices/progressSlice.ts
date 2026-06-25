import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { progressApi } from '../../services/algorithmService';
import { Progress } from '../../types';

interface ProgressState {
  data: Progress | null;
  loading: boolean;
}

const initialState: ProgressState = { data: null, loading: false };

export const fetchProgress = createAsyncThunk('progress/fetch', async () => {
  const res = await progressApi.get();
  return res.data.data as Progress;
});

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProgress.pending, (state) => { state.loading = true; })
      .addCase(fetchProgress.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchProgress.rejected, (state) => { state.loading = false; });
  },
});

export default progressSlice.reducer;
