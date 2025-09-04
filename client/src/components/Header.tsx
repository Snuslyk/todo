import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Box, Button, IconButton, Avatar, Menu, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, TextField, CircularProgress, Tooltip, Chip, Stack } from '@mui/material';
import LoginOutlinedIcon from '@mui/icons-material/LoginOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import { useAppDispatch, useAppSelector } from '../features/hooks';
import { login, logout, selectAuthLoading, selectAuthError, selectToken } from '../features/auth/authSlice';

export default function Header() {
  const dispatch = useAppDispatch();
  const token = useAppSelector(selectToken);
  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await dispatch(login({ username, password }));
  };

  return (
    <AppBar position="sticky" color="transparent" sx={{ backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,.06)', mt: 2, borderRadius: 3 }}>
      <Toolbar>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <TaskAltOutlinedIcon color="primary" />
          <Typography variant="h6" sx={{ fontWeight: 900 }}>Dashboard</Typography>
          <Chip label="ToDo" size="small" sx={{ bgcolor: 'rgba(184,243,110,.15)', color: 'primary.main', fontWeight: 700 }} />
        </Stack>
        <Box sx={{ flexGrow: 1 }} />
        {!token ? (
          <Button variant="contained" startIcon={<LoginOutlinedIcon />} onClick={() => setOpen(true)}>Войти</Button>
        ) : (
          <>
            <Tooltip title="Администратор">
              <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} size="small">
                <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', color: '#0D0F12' }}>A</Avatar>
              </IconButton>
            </Tooltip>
            <Menu open={Boolean(anchorEl)} anchorEl={anchorEl} onClose={() => setAnchorEl(null)}>
              <MenuItem onClick={() => { setAnchorEl(null); dispatch(logout({} as any)); }}>
                <LogoutOutlinedIcon fontSize="small" style={{ marginRight: 8 }} /> Выйти
              </MenuItem>
            </Menu>
          </>
        )}
      </Toolbar>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Вход администратора</DialogTitle>
        <form onSubmit={handleLogin} autoComplete="off">
          <DialogContent sx={{ pt: 1 }}>
            <Box sx={{ display: 'grid', gap: 2, mt: 1 }}>
              <TextField
                  autoFocus
                  label="Логин"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  inputProps={{ autoComplete: 'username' }}
              />
              <TextField
                  label="Пароль"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  inputProps={{ autoComplete: 'current-password' }}
              />
              {error && <Typography variant="caption" color="error">{error}</Typography>}
            </Box>
          </DialogContent>

          <DialogActions sx={{ justifyContent: 'space-between', width: '100%', pb: 2, pr: 3, pl: 3 }}>
            <Button onClick={() => setOpen(false)}>Отмена</Button>
            <Button
                type="submit"
                variant="contained"
                disabled={loading}
                startIcon={loading ? <CircularProgress size={18} /> : <LoginOutlinedIcon />}
            >
              Войти
            </Button>
          </DialogActions>
        </form>
      </Dialog>

    </AppBar>
  );
}
