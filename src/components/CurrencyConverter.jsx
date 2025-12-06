import { useState, useEffect } from 'react';
import { Paper, Box, CircularProgress } from '@mui/material';
import { AmountInput } from './AmountInput';
import { CurrencySelect } from './CurrencySelect';
import { SwapButton } from './SwapButton';
import { ConvertButton } from './ConvertButton';
import { ErrorAlert } from './ErrorAlert';
import { ResultDisplay } from './ResultDisplay';
import { useCurrencyConverter } from '../hooks/useCurrencyConverter';
import { DEFAULT_CURRENCIES } from '../constants/currencies';
import { colors } from '../config/colors';

export const CurrencyConverter = () => {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState(DEFAULT_CURRENCIES[0]);
  const [toCurrency, setToCurrency] = useState(DEFAULT_CURRENCIES[1]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currencies, setCurrencies] = useState([]);
  const [currenciesLoading, setCurrenciesLoading] = useState(true);
  const {
    loadCurrencies,
    convertCurrency,
  } = useCurrencyConverter({
    setCurrenciesLoading,
    setError,
    setFromCurrency,
    setToCurrency,
    setResult,
    setLoading,
    setCurrencies,
    amount,
    fromCurrency,
    toCurrency,
  });

  useEffect(() => {
    loadCurrencies();
  }, []);

  const clearError = () => {
    setError(null);
  };

  const cleanResults = () => {
    setResult(null);
    clearError();
  };

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
    cleanResults();
  };

  const handleFromCurrencyChange = (e) => {
    setFromCurrency(e.target.value);
    cleanResults();
  };

  const handleToCurrencyChange = (e) => {
    setToCurrency(e.target.value);
    cleanResults();
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    cleanResults();
  };

  const handleConvert = async () => {
    await convertCurrency();
  };

  return (
    <Paper
      elevation={24}
      sx={{
        p: 4,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        background: colors.gradients.paper,
        border: `1px solid ${colors.border.paper}`,
      }}
    >
      <AmountInput value={amount} onChange={handleAmountChange} />

      {currenciesLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <CurrencySelect
            label="From"
            value={fromCurrency}
            onChange={handleFromCurrencyChange}
            currencies={currencies}
          />
          <SwapButton onClick={handleSwap} />
          <CurrencySelect
            label="To"
            value={toCurrency}
            onChange={handleToCurrencyChange}
            currencies={currencies}
          />
        </Box>
      )}

      <ConvertButton
        onClick={handleConvert}
        loading={loading}
        disabled={loading || !amount}
      />

      <ErrorAlert message={error} onClose={clearError} />

      <ResultDisplay
        amount={amount}
        fromCurrency={fromCurrency}
        result={result}
        toCurrency={toCurrency}
      />
    </Paper>
  );
};

