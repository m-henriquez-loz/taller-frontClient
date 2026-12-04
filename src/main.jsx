import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import 'bootstrap/dist/css/bootstrap-grid.min.css';
import 'bootstrap/dist/css/bootstrap-utilities.min.css';
import './style.css';
import App from './App';
import { DataProvider } from './context/DataContext';

const theme = createTheme({palette:{primary:{main:'#126456'},background:{default:'#f7f8f4'}},
  shape:{borderRadius:14}, typography:{button:{textTransform:'none', fontWeight:700}}});
createRoot(document.getElementById('root')).render(<ThemeProvider theme={theme}><CssBaseline/>
  <BrowserRouter><DataProvider><App/></DataProvider></BrowserRouter></ThemeProvider>);
