import { Box, Typography } from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

export const Header = ({ title = 'default title' }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        color: 'white',
      }}
    >
      <AttachMoneyIcon sx={{ fontSize: 48 }} />
      <Typography variant="h3" component="h1" fontWeight="bold">
        {title}
      </Typography>
    </Box>
  );
};

