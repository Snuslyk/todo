import React, { useState } from 'react';
import { Card, CardContent, Stack, TextField, Button, Chip } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { useAppDispatch } from '../hooks';
import { createTask } from './tasksSlice';

export default function TaskForm() {
  const dispatch = useAppDispatch();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  function validateEmail(e: string) { return /.+@.+\..+/.test(e); }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username || !email || !text) { setError('Заполните все поля'); return; }
    if (!validateEmail(email)) { setError('Некорректный email'); return; }
    setError(null);
    await dispatch(createTask({ username, email, text }));
    setUsername(''); setEmail(''); setText('');
  }

  return (
    <Card component="form" onSubmit={onSubmit}>
      <CardContent>
        <Stack spacing={2}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Chip label="Новая задача" sx={{ bgcolor: 'rgba(184,243,110,.15)', color: 'primary.main', fontWeight: 700 }} />
          </Stack>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <TextField fullWidth label="Имя пользователя" value={username} onChange={(e) => setUsername(e.target.value)} />
            <TextField fullWidth label="E‑mail" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Stack>
          <TextField fullWidth label="Текст задачи" multiline minRows={3} value={text} onChange={(e) => setText(e.target.value)} />
          {error && <span style={{ color: '#ff5449', fontSize: 12 }}>{error}</span>}
          <Stack direction="row" justifyContent="flex-end">
            <Button type="submit" variant="contained" startIcon={<AddRoundedIcon />}>Добавить</Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
