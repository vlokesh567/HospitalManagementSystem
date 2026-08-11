import { createSlice } from '@reduxjs/toolkit';
import { currentUser } from '@/data/dummy';

interface AuthState {
  user: typeof currentUser;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: currentUser,
  isAuthenticated: true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state) => { state.isAuthenticated = true; },
    logout: (state) => { state.isAuthenticated = false; },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
