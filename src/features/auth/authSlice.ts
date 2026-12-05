import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { fetchCurrentUserWithToken } from './api/authApi';
import { clearAuthSessionStorage, getAuthSession } from './authStorage';
import type { AuthUser } from './types';

export type { AuthUser } from './types';

type AuthState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isRestoringSession: boolean;
  isLoggingOut: boolean;
};

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isRestoringSession: true,
  isLoggingOut: false,
};

export const restoreAuthSession = createAsyncThunk<AuthUser | null>(
  'auth/restoreSession',
  async () => {
    const stored = await getAuthSession();
    if (!stored) {
      return null;
    }

    const result = await fetchCurrentUserWithToken(stored.accessToken);
    if ('user' in result) {
      return result.user;
    }

    if ('unauthorized' in result) {
      await clearAuthSessionStorage();
      return null;
    }

    // Preserve stored Keychain session when token cannot be verified due to a transient network failure.
    return stored.user;
  },
);

export const logoutAuthSession = createAsyncThunk<void>(
  'auth/logoutSession',
  async () => {
    await clearAuthSessionStorage();
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setRestoringSession(state, action: PayloadAction<boolean>) {
      state.isRestoringSession = action.payload;
    },
    setAuthenticatedUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.isRestoringSession = false;
    },
    clearAuthSession(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.isRestoringSession = false;
      state.isLoggingOut = false;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(restoreAuthSession.pending, state => {
        state.isRestoringSession = true;
      })
      .addCase(restoreAuthSession.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = Boolean(action.payload);
        state.isRestoringSession = false;
      })
      .addCase(restoreAuthSession.rejected, state => {
        state.user = null;
        state.isAuthenticated = false;
        state.isRestoringSession = false;
      })
      .addCase(logoutAuthSession.pending, state => {
        state.isLoggingOut = true;
      })
      .addCase(logoutAuthSession.fulfilled, state => {
        state.user = null;
        state.isAuthenticated = false;
        state.isLoggingOut = false;
      })
      .addCase(logoutAuthSession.rejected, state => {
        state.user = null;
        state.isAuthenticated = false;
        state.isLoggingOut = false;
      });
  },
});

export const { setRestoringSession, setAuthenticatedUser, clearAuthSession } =
  authSlice.actions;

export default authSlice.reducer;
