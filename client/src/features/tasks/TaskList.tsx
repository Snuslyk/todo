import React, { useEffect, useState, useMemo } from 'react';
import { Card, CardContent, Stack, Typography, Chip, TextField, Button, Box } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DoneAllOutlinedIcon from '@mui/icons-material/DoneAllOutlined';
import { useAppDispatch, useAppSelector } from '../hooks';
import { fetchTasks, selectTasks, selectTasksError, selectTasksLoading, updateTask, selectFilter } from './tasksSlice';
import { selectToken } from '../auth/authSlice';

function TaskItem({ task, token, onSave, onToggle }: { task: any; token: string | null; onSave: (id: number, text: string) => void; onToggle: (id: number, completed: boolean) => void; }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(task.text);

  return (
    <Card sx={{ overflow: 'hidden' }}>
      <Box sx={{ height: 6, bgcolor: task.completed ? 'primary.main' : 'rgba(255,255,255,.08)' }} />
      <CardContent>
        <Stack spacing={1.5}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" alignItems="center" spacing={1.2}>
              <Typography variant="subtitle1" fontWeight={800}>{task.username}</Typography>
              <Typography variant="caption" color="text.secondary">({task.email})</Typography>
            </Stack>
            <Stack direction="row" spacing={1}>
              <Chip
                  size="small"
                  icon={
                    <Box
                        component="span"
                        sx={{
                          width: 18,
                          height: 18,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                    >
                      {task.completed
                          ? <CheckCircleOutlineIcon sx={{ fontSize: 16 }} />
                          : <RadioButtonUncheckedIcon sx={{
                              fontSize: 16,
                              color: 'text.secondary'
                          }} />
                      }
                    </Box>
                  }
                  label={task.completed ? 'выполнено' : 'в работе'}
                  color={task.completed ? 'primary' : 'default'}
                  variant={task.completed ? 'filled' : 'outlined'}
                  sx={{
                    '& .MuiChip-label': {
                      paddingLeft: 0.5,
                      paddingRight: 1,
                        color: task.completed ? undefined : 'text.secondary',
                    },
                    '& .MuiChip-icon': {
                      margin: 0,
                      marginLeft: 0.5
                    },
                    fontWeight: 400,
                  }}
              />
              {task.editedByAdmin ? <Chip label="ред. админ" variant="outlined" /> : null}
            </Stack>
          </Stack>

          {!editing && <Typography>{task.text}</Typography>}
          {editing && <TextField value={text} onChange={(e) => setText(e.target.value)} multiline minRows={3} />}

          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="caption" color="text.secondary">Создано: {new Date(task.createdAt).toLocaleString()}</Typography>
            {token && (
              <Stack direction="row" spacing={1}>
                {!editing ? (
                  <Button startIcon={<EditOutlinedIcon />} onClick={() => setEditing(true)}>Редактировать</Button>
                ) : (
                  <>
                    <Button variant="contained" onClick={() => { onSave(task.id, text); setEditing(false); }}>Сохранить</Button>
                    <Button onClick={() => { setText(task.text); setEditing(false); }}>Отмена</Button>
                  </>
                )}
                <Button startIcon={<DoneAllOutlinedIcon />} onClick={() => onToggle(task.id, !task.completed)}>
                  {task.completed ? 'Снять выполнено' : 'Отметить выполнено'}
                </Button>
              </Stack>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function TaskList() {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector(selectTasks);
  const loading = useAppSelector(selectTasksLoading);
  const error = useAppSelector(selectTasksError);
  const token = useAppSelector(selectToken);
  const filter = useAppSelector(selectFilter);

  useEffect(() => { void dispatch(fetchTasks()); }, [dispatch]);

  const filtered = useMemo(() => {
    if (filter === 'completed') return tasks.filter(t => t.completed === 1);
    if (filter === 'active') return tasks.filter(t => t.completed === 0);
    return tasks;
  }, [tasks, filter]);

  async function saveText(id: number, text: string) { if (!token) return; await dispatch(updateTask({ id, text, token })); }
  async function toggleCompleted(id: number, completed: boolean) { if (!token) return; await dispatch(updateTask({ id, completed, token })); }

  return (
    <Stack spacing={2}>
      {loading && <Card><CardContent>Загрузка…</CardContent></Card>}
      {error && <Card><CardContent><span style={{ color: '#ff5449' }}>{error}</span></CardContent></Card>}
      {filtered.map((t) => (<TaskItem key={t.id} task={t} token={token} onSave={saveText} onToggle={toggleCompleted} />))}
      {!loading && filtered.length === 0 && <Card><CardContent>Задач нет</CardContent></Card>}
    </Stack>
  );
}
