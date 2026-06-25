import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import vizReducer from './slices/vizSlice';
import progressReducer from './slices/progressSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    viz: vizReducer,
    progress: progressReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
