import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../store';

const API_BASE = (import.meta as any).env?.VITE_API_URL || 'http://localhost:4000/api';

export interface Task { id: number; username: string; email: string; text: string; completed: number; editedByAdmin: number; createdAt: string; }
export type SortKey = 'username' | 'email' | 'status';
export type Order = 'asc' | 'desc';
export type FilterKey = 'all' | 'completed' | 'active';

export const fetchTasks = createAsyncThunk('tasks/fetch', async (_: void, { getState, rejectWithValue }) => {
  const s = getState() as RootState; const { page, sort, order } = s.tasks;
  try { const url = new URL(`${API_BASE}/tasks`); url.searchParams.set('page', String(page)); url.searchParams.set('sort', sort); url.searchParams.set('order', order);
    const res = await fetch(url.toString()); if (!res.ok) throw new Error('Failed to fetch tasks'); return await res.json(); } catch (e: any) { return rejectWithValue(e.message); }
});

export const createTask = createAsyncThunk('tasks/create', async (payload: { username: string; email: string; text: string }, { dispatch, rejectWithValue }) => {
  try { const res = await fetch(`${API_BASE}/tasks`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!res.ok) { const data = await res.json().catch(() => ({})); throw new Error(data.error || 'Failed to create task'); }
    await dispatch(fetchTasks()); return await res.json(); } catch (e: any) { return rejectWithValue(e.message); }
});

export const updateTask = createAsyncThunk('tasks/update', async (payload: { id: number; text?: string; completed?: boolean; token: string }, { dispatch, rejectWithValue }) => {
  try { const res = await fetch(`${API_BASE}/tasks/${payload.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${payload.token}` }, body: JSON.stringify({ text: payload.text, completed: payload.completed }) });
    if (!res.ok) { const data = await res.json().catch(() => ({})); throw new Error(data.error || 'Failed to update task'); }
    await dispatch(fetchTasks()); return await res.json(); } catch (e: any) { return rejectWithValue(e.message); }
});

interface TasksState { items: Task[]; total: number; page: number; pageSize: number; sort: SortKey; order: Order; loading: boolean; error: string | null; filter: FilterKey; }
const initialState: TasksState = { items: [], total: 0, page: 1, pageSize: 3, sort: 'username', order: 'asc', loading: false, error: null, filter: 'all' };

const tasksSlice = createSlice({
  name: 'tasks', initialState,
  reducers: {
    setPage: (s, a: PayloadAction<number>) => { s.page = a.payload; },
    setSort: (s, a: PayloadAction<SortKey>) => { s.sort = a.payload; s.page = 1; },
    setOrder: (s, a: PayloadAction<Order>) => { s.order = a.payload; s.page = 1; },
    setFilter: (s, a: PayloadAction<FilterKey>) => { s.filter = a.payload; }
  },
  extraReducers: (b) => {
    b.addCase(fetchTasks.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(fetchTasks.fulfilled, (s, a) => { s.loading = false; s.items = a.payload.tasks; s.total = a.payload.total; s.page = a.payload.page; s.pageSize = a.payload.pageSize; s.sort = a.payload.sort; s.order = a.payload.order; })
     .addCase(fetchTasks.rejected, (s, a) => { s.loading = false; s.error = (a.payload as string) || 'Error'; })
     .addCase(createTask.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(createTask.fulfilled, (s) => { s.loading = false; })
     .addCase(createTask.rejected, (s, a) => { s.loading = false; s.error = (a.payload as string) || 'Error'; })
     .addCase(updateTask.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(updateTask.fulfilled, (s) => { s.loading = false; })
     .addCase(updateTask.rejected, (s, a) => { s.loading = false; s.error = (a.payload as string) || 'Error'; });
  }
});
export const { setPage, setSort, setOrder, setFilter } = tasksSlice.actions;
export const selectTasks = (s: RootState) => s.tasks.items;
export const selectTotal = (s: RootState) => s.tasks.total;
export const selectPage = (s: RootState) => s.tasks.page;
export const selectPageSize = (s: RootState) => s.tasks.pageSize;
export const selectSort = (s: RootState) => s.tasks.sort;
export const selectOrder = (s: RootState) => s.tasks.order;
export const selectFilter = (s: RootState) => s.tasks.filter;
export const selectTasksLoading = (s: RootState) => s.tasks.loading;
export const selectTasksError = (s: RootState) => s.tasks.error;
export default tasksSlice.reducer;
