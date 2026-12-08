import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import App from './App';
import './styles.css';

const theme = createTheme({ palette: { primary: { main: '#713B91' }, secondary: { main: '#159D9A' }, background: { default: '#fff' } }, typography: { fontFamily: 'DM Sans, sans-serif', button: { textTransform: 'none', fontWeight: 700 } }, shape: { borderRadius: 16 } });
const basename = import.meta.env.BASE_URL === '/' ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '');
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><ThemeProvider theme={theme}><CssBaseline /><BrowserRouter basename={basename}><App /></BrowserRouter></ThemeProvider></React.StrictMode>);
