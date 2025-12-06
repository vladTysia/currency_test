import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@mui/material/styles';
import { AmountInput } from '../AmountInput';
import { theme } from '../../config/theme';

const renderWithTheme = (component) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>);
};

describe('AmountInput', () => {
  it('should render input field', () => {
    renderWithTheme(<AmountInput value="" onChange={() => {}} />);
    const input = screen.getByLabelText('Amount');
    expect(input).toBeInTheDocument();
  });

  it('should display value', () => {
    renderWithTheme(<AmountInput value="100" onChange={() => {}} />);
    const input = screen.getByLabelText('Amount');
    expect(input).toHaveValue(100);
  });

  it('should call onChange when value changes', async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    
    renderWithTheme(<AmountInput value="" onChange={handleChange} />);
    const input = screen.getByLabelText('Amount');
    
    await user.type(input, '100');
    
    expect(handleChange).toHaveBeenCalled();
  });
});

