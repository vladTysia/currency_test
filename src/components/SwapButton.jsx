import { Button } from '@mui/material';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import { colors } from '../config/colors';

export const SwapButton = ({ onClick }) => {
  return (
    <Button
      variant="contained"
      onClick={onClick}
      sx={{
        minWidth: 56,
        height: 56,
        borderRadius: '50%',
        background: colors.gradients.button,
        '&:hover': {
          background: colors.gradients.buttonHover,
          transform: 'rotate(180deg)',
          transition: 'transform 0.3s ease',
        },
        transition: 'transform 0.3s ease',
      }}
    >
      <SwapHorizIcon />
    </Button>
  );
};

