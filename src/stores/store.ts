import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import authReducer from './slices/authSlice';
import notificationReducer from './slices/notificationSlice';
import { apiSlice } from './api/apiSlice';

/**
 * Redux Persist storage handling: 
 * Using unknown cast as a workaround for CJS/ESM compatibility issues in redux-persist
 */
const storageModule = (storage as unknown as { default: typeof storage }).default || storage;

const authPersistConfig = {
  key: 'auth',
  version: 1,
  storage: storageModule,
};

const notificationPersistConfig = {
  key: 'notifications',
  version: 1,
  storage: storageModule,
};

/**
 * Root Reducer:
 * We use 'as unknown' casts for persistReducer because of a known type mismatch 
 * between redux-persist and the latest Redux Toolkit definitions.
 */
const rootReducer = combineReducers({
  [apiSlice.reducerPath]: apiSlice.reducer,
  auth: persistReducer(authPersistConfig, authReducer) as unknown as typeof authReducer,
  notifications: persistReducer(notificationPersistConfig, notificationReducer) as unknown as typeof notificationReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(apiSlice.middleware),
});

export const persistor = persistStore(store);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
