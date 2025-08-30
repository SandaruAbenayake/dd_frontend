import React from 'react';
import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import App from './App';
import './index.css';

// ✅ Add these:
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// ✅ Create a custom theme (optional)
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#000',
    },
    secondary: {
      main: '#f50057',
    },
  },
  typography: {
    fontFamily: `"Baskerville Old Face", "Helvetica", "Arial", sans-serif`,
  },
});

const root = createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    {/* ✅ Wrap App with ThemeProvider */}
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>
);
