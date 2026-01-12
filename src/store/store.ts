import { configureStore } from '@reduxjs/toolkit';
import partnerReducer from './slices/partnerSlice';

export const store = configureStore({
  reducer: {
    partner: partnerReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
