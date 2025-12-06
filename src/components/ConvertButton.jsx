import { Button, CircularProgress } from '@mui/material';
import { colors } from '../config/colors';

export const ConvertButton = ({ onClick, loading, disabled }) => {
  return (
    <Button
      variant="contained"
      size="large"
      onClick={onClick}
      disabled={disabled}
      fullWidth
      sx={{
        py: 1.8,
        background: colors.gradients.button,
        fontSize: '1.1rem',
        fontWeight: 600,
        textTransform: 'none',
        boxShadow: colors.shadow.button,
        '&:hover': {
          background: colors.gradients.buttonHover,
          boxShadow: colors.shadow.buttonHover,
          transform: 'translateY(-2px)',
        },
        '&:disabled': {
          background: 'rgba(99, 102, 241, 0.3)',
        },
        transition: 'all 0.3s ease',
      }}
    >
      {loading ? <CircularProgress size={24} color="inherit" /> : 'Convert'}
    </Button>
  );
};

