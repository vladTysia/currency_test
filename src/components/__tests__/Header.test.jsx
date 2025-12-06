import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { Header } from '../Header';
import { theme } from '../../config/theme';

const renderWithTheme = (component) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>);
};

describe('Header', () => {
  it('should render title prop', () => {
    renderWithTheme(<Header title="Test Title" />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('should render default title when no prop provided', () => {
    renderWithTheme(<Header />);
    expect(screen.getByText('default title')).toBeInTheDocument();
  });
});

