import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type AuthUser = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image?: string;
};

type AuthState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isRestoringSession: boolean;
};

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isRestoringSession: false,
};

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
    },
  },
});

export const { setRestoringSession, setAuthenticatedUser, clearAuthSession } =
  authSlice.actions;

export default authSlice.reducer;
