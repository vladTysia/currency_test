import { convertCurrency as convertCurrencyService } from '../services/exchangeRateService';
import { fetchCurrencies as fetchCurrenciesService } from '../services/currencyService';
import { ERROR_TEXT } from '../constants/errorTexts';
import { DEFAULT_CURRENCIES } from '../constants/currencies';

export const useCurrencyConverter = ({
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
}) => {

  const loadCurrencies = async () => {
    try {
      setCurrenciesLoading(true);
      setError(null);
      const fetchedCurrencies = await fetchCurrenciesService();
      setCurrencies(fetchedCurrencies);
      
      const defaultFromCurrency = fetchedCurrencies.find(c => c.code === DEFAULT_CURRENCIES[0]);
      const defaultToCurrency = fetchedCurrencies.find(c => c.code === DEFAULT_CURRENCIES[1]);

      if (defaultFromCurrency && defaultToCurrency) {
        setFromCurrency(DEFAULT_CURRENCIES[0]);
        setToCurrency(DEFAULT_CURRENCIES[1]);
      } else {
        setFromCurrency(fetchedCurrencies[0].code);
        setToCurrency(fetchedCurrencies[1].code);
      }
    } catch (err) {
      setError(ERROR_TEXT.failedToLoad);
    } finally {
      setCurrenciesLoading(false);
    }
  };

  const convertCurrency = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      setError(ERROR_TEXT.wrongAmount);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const convertedAmount = await convertCurrencyService(
        amount,
        fromCurrency,
        toCurrency
      );
      setResult(convertedAmount);
    } catch (err) {
      setError(ERROR_TEXT.conversionError);
    } finally {
      setLoading(false);
    }
  };


  return {
    loadCurrencies,
    convertCurrency,
  };
};

