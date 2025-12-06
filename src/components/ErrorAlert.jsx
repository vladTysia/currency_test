import { Alert } from '@mui/material';
import { colors } from '../config/colors';

export const ErrorAlert = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <Alert
      severity="error"
      onClose={onClose}
      sx={{
        borderRadius: 2,
        '& .MuiAlert-icon': {
          color: colors.error,
        },
      }}
    >
      {message}
    </Alert>
  );
};

