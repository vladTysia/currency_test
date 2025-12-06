import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import { theme } from './config/theme';
import { appStyles } from './styles/appStyles';
import { Header } from './components/Header';
import { CurrencyConverter } from './components/CurrencyConverter';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={appStyles.mainContainer}>
        <Container maxWidth="sm">
          <Box sx={appStyles.contentContainer}>
            <Header title="Currency Converter" />
            <CurrencyConverter />
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;

