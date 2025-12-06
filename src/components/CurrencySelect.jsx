import { FormControl, InputLabel, Select, MenuItem, Box } from '@mui/material';

export const CurrencySelect = ({ label, value, onChange, currencies = [] }) => {
  return (
    <FormControl fullWidth sx={{ flex: 1, minWidth: 120 }}>
      <InputLabel>{label}</InputLabel>
      <Select
        value={value}
        label={label}
        onChange={onChange}
        sx={{
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'primary.light',
          },
        }}
      >
        {currencies.map((currency) => (
          <MenuItem key={currency.code} value={currency.code}>
            <Box>
              <Box component="span" sx={{ fontWeight: 600 }}>
                {currency.code}
              </Box>
              {' - '}
              <Box component="span" sx={{ color: 'text.secondary' }}>
                {currency.name}
              </Box>
            </Box>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

