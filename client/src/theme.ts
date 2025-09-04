import { createTheme } from '@mui/material/styles';

const seed = '#B8F36E';
export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: seed },
    secondary: { main: '#7c8aff' },
    background: { default: '#0D0F12', paper: '#111318' },
    text: { primary: '#E8EAF2', secondary: '#A9AFBC' }
  },
  shape: { borderRadius: 22 },
  shadows: ['none','0 8px 24px rgba(0,0,0,.35)', ...Array(23).fill('0 8px 24px rgba(0,0,0,.35)')] as any,
  typography: { fontFamily: 'Inter, Outfit, ui-sans-serif, system-ui, Arial', h1: { fontWeight: 800 }, h2: { fontWeight: 700 }, h3: { fontWeight: 700 } },
  components: {
    MuiPaper: { styleOverrides: { root: { borderRadius: 22, border: '1px solid rgba(255,255,255,.06)', backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { elevation: 0 }, styleOverrides: { root: { borderRadius: 24, border: '1px solid rgba(255,255,255,.06)' } } },
    MuiAppBar: { styleOverrides: { root: { border: '1px solid rgba(255,255,255,.06)', backgroundColor: '#0F1115' } } },
    MuiButton: { styleOverrides: { root: { borderRadius: 18, textTransform: 'none', fontWeight: 700 } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 999 } } },
    MuiDialog: { styleOverrides: { paper: { borderRadius: 24, border: '1px solid rgba(255,255,255,.08)' } } }
  }
});
