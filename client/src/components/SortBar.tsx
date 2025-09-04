import React from 'react';
import {
  Card,
  CardContent,
  Stack,
  Tooltip,
  IconButton,
  Typography,
  Divider,
  Chip,
  Button
} from '@mui/material';
import SwapVertIcon from '@mui/icons-material/SwapVert';
import { useAppDispatch, useAppSelector } from '../features/hooks';
import {
  selectOrder,
  selectSort,
  selectFilter,
  setOrder,
  setSort,
  setFilter,
  fetchTasks,
  selectTasks,
} from '../features/tasks/tasksSlice';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

export default function SortBar() {
  const dispatch = useAppDispatch();
  const sort = useAppSelector(selectSort);
  const order = useAppSelector(selectOrder);
  const filter = useAppSelector(selectFilter);
  const tasks = useAppSelector(selectTasks);

  const pageTotal = tasks.length;
  const pageCompleted = tasks.filter(t => t.completed === 1).length;
  const pageActive = pageTotal - pageCompleted;

  async function applySort(s: 'username'|'email'|'status') {
    dispatch(setSort(s));
    await dispatch(fetchTasks());
  }
  async function toggleOrder() {
    dispatch(setOrder(order === 'asc' ? 'desc' : 'asc'));
    await dispatch(fetchTasks());
  }

  return (
      <Card>
        <CardContent
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%',
            }}
        >
          <Stack spacing={2}>
            {/* Заголовок */}
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Stack direction="row" alignItems="center" spacing={1}>
                <Chip label="Фильтры и сортировка" sx={{ bgcolor: 'rgba(184,243,110,.15)', color: 'primary.main', fontWeight: 700 }} />
              </Stack>
              <Tooltip title={order === 'asc' ? 'По возрастанию' : 'По убыванию'}>
                <IconButton onClick={toggleOrder} size="small" sx={{ bgcolor: 'rgba(184,243,110,.15)' }}>
                  {order === 'asc' ? <SwapVertIcon sx={{ transform: 'rotate(180deg)' }} /> : <SwapVertIcon />}
                </IconButton>
              </Tooltip>
            </Stack>

            <Stack spacing={1.2}>
              {/* --- Фильтры --- */}
              <Stack spacing={1.2}>
                <Typography variant="caption" color="text.secondary" sx={{ pl: 0.5 }}>
                  Фильтровать по
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  <Chip
                      label={`Все · ${pageTotal}`}
                      variant={filter === 'all' ? 'filled' : 'outlined'}
                      color={filter === 'all' ? 'primary' : 'default'}
                      onClick={() => dispatch(setFilter('all'))}
                  />
                  <Chip
                      label={`В работе · ${pageActive}`}
                      variant={filter === 'active' ? 'filled' : 'outlined'}
                      color={filter === 'active' ? 'primary' : 'default'}
                      onClick={() => dispatch(setFilter('active'))}
                  />
                  <Chip
                      label={`Выполненные · ${pageCompleted}`}
                      variant={filter === 'completed' ? 'filled' : 'outlined'}
                      color={filter === 'completed' ? 'primary' : 'default'}
                      onClick={() => dispatch(setFilter('completed'))}
                  />
                </Stack>
              </Stack>

              <Divider flexItem sx={{ opacity: 0.1 }} />

              {/* --- Сортировка --- */}
              <Stack spacing={1.2}>
                <Typography variant="caption" color="text.secondary" sx={{ pl: 0.5 }}>
                  Сортировать по
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  <Chip
                      label="Имя"
                      variant={sort === 'username' ? 'filled' : 'outlined'}
                      color={sort === 'username' ? 'primary' : 'default'}
                      onClick={() => applySort('username')}
                  />
                  <Chip
                      label="E-mail"
                      variant={sort === 'email' ? 'filled' : 'outlined'}
                      color={sort === 'email' ? 'primary' : 'default'}
                      onClick={() => applySort('email')}
                  />
                  <Chip
                      label="Статус"
                      variant={sort === 'status' ? 'filled' : 'outlined'}
                      color={sort === 'status' ? 'primary' : 'default'}
                      onClick={() => applySort('status')}
                  />
                </Stack>
              </Stack>
            </Stack>
          </Stack>

          {/* bottom helper row чтобы заполнить визуально */}
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ pt: 0.5 }}>
            <Typography variant="caption" color="text.secondary">
              Показано: {filter === "all" ? pageTotal : filter === "active" ? pageActive : pageCompleted} / {pageTotal}
            </Typography>
            <Button type="submit" variant="contained" startIcon={<RestartAltIcon />}
                    onClick={async () => {
                      dispatch(setFilter('all'))
                      await applySort('username')
                    }
            }>Сбросить</Button>
          </Stack>
        </CardContent>
      </Card>
  );

}
