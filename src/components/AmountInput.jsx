import { TextField } from '@mui/material';

export const AmountInput = ({ value, onChange }) => {
  return (
    <TextField
      label="Amount"
      type="number"
      value={value}
      onChange={onChange}
      fullWidth
      variant="outlined"
      inputProps={{ min: 0, step: 0.01 }}
      sx={{
        '& .MuiOutlinedInput-root': {
          '&:hover fieldset': {
            borderColor: 'primary.light',
          },
        },
      }}
    />
  );
};

