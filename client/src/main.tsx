import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import App from './App';
import { store } from './store';
import { theme } from './theme';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
            sx={{
                bgcolor: 'background.default',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
          <App />
        </Box>
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);
