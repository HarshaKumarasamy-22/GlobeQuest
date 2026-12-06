import { configureStore } from '@reduxjs/toolkit';

import { authApi } from '../features/auth/api/authApi';
import authReducer from '../features/auth/authSlice';
import compareReducer from '../features/compare/compareSlice';
import { countriesApi } from '../features/countries/api/countriesApi';
import favouritesReducer from '../features/favourites/favouritesSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    favourites: favouritesReducer,
    compare: compareReducer,
    [authApi.reducerPath]: authApi.reducer,
    [countriesApi.reducerPath]: countriesApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      countriesApi.middleware,
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
