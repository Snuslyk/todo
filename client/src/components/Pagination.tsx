import React from 'react';
import { Card, CardContent, Stack, Pagination as MuiPagination } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../features/hooks';
import { fetchTasks, selectPage, selectPageSize, selectTotal, setPage } from '../features/tasks/tasksSlice';
export default function Pagination() {
  const d = useAppDispatch();
  const page = useAppSelector(selectPage);
  const total = useAppSelector(selectTotal);
  const pageSize = useAppSelector(selectPageSize);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  async function go(p: number) { d(setPage(p)); await d(fetchTasks()); }
  return (
    <Card><CardContent sx={{ pt: 2, pb: '16px !important' }}>
      <Stack direction="row" justifyContent="center">
        <MuiPagination page={page} count={totalPages} onChange={(_, p) => go(p)} color="primary" />
      </Stack>
    </CardContent></Card>
  );
}
