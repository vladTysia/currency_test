import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { ResultDisplay } from '../ResultDisplay';
import { theme } from '../../config/theme';

const renderWithTheme = (component) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>);
};

describe('ResultDisplay', () => {
  it('should not render when result is null', () => {
    const { container } = renderWithTheme(
      <ResultDisplay amount="100" fromCurrency="USD" result={null} toCurrency="EUR" />
    );
    expect(container.firstChild).toHaveStyle({ opacity: '0' });
  });

  it('should render result when provided', () => {
    renderWithTheme(
      <ResultDisplay amount="100" fromCurrency="USD" result="85.50" toCurrency="EUR" />
    );
    
    expect(screen.getByText('100 USD')).toBeInTheDocument();
    expect(screen.getByText('= 85.50 EUR')).toBeInTheDocument();
  });
});

