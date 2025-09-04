import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { RootState } from '../../store';

const API_BASE = (import.meta as any).env?.VITE_API_URL || 'http://localhost:4000/api';

export const login = createAsyncThunk('auth/login', async (payload: { username: string; password: string }, { rejectWithValue }) => {
  try {
    const res = await fetch(`${API_BASE}/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!res.ok) { const data = await res.json().catch(() => ({})); throw new Error(data.error || 'Login failed'); }
    return (await res.json()) as { token: string };
  } catch (e: any) { return rejectWithValue(e.message); }
});

interface AuthState { token: string | null; loading: boolean; error: string | null; }
const initialState: AuthState = { token: localStorage.getItem('token'), loading: false, error: null };

const slice = createSlice({
  name: 'auth', initialState,
  reducers: {
    logout(state) { state.token = null; localStorage.removeItem('token'); },
    setToken(state, action) { state.token = action.payload; if (action.payload) localStorage.setItem('token', action.payload); }
  },
  extraReducers: (b) => {
    b.addCase(login.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(login.fulfilled, (s, a) => { s.loading = false; s.token = a.payload.token; localStorage.setItem('token', a.payload.token); })
     .addCase(login.rejected, (s, a) => { s.loading = false; s.error = (a.payload as string) || 'Error'; });
  }
});
export const { logout, setToken } = slice.actions;
export const selectToken = (s: RootState) => s.auth.token;
export const selectAuthLoading = (s: RootState) => s.auth.loading;
export const selectAuthError = (s: RootState) => s.auth.error;
export default slice.reducer;
