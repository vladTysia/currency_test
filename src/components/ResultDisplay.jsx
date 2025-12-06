import { Box, Typography } from '@mui/material';
import { colors } from '../config/colors';

export const ResultDisplay = ({ amount, fromCurrency, result, toCurrency }) => {
  return (
    <Box
      sx={{
        minHeight: result ? 'auto' : '120px',
        p: result ? 4 : 0,
        background: result ? colors.gradients.result : 'transparent',
        borderRadius: 3,
        textAlign: 'center',
        border: result ? `1px solid ${colors.border.result}` : 'none',
        backdropFilter: result ? 'blur(10px)' : 'none',
        opacity: result ? 1 : 0,
        transition: 'all 0.3s ease-in-out',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {result && (
        <>
          <Typography variant="h6" component="div" gutterBottom color="text.secondary">
            {amount} {fromCurrency}
          </Typography>
          <Typography
            variant="h3"
            component="div"
            fontWeight="bold"
            sx={{
              background: colors.gradients.resultText,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            = {result} {toCurrency}
          </Typography>
        </>
      )}
    </Box>
  );
};

