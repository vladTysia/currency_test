import { convertCurrency as convertCurrencyApi } from './api/exchangeRateApi';

export const convertCurrency = async (amount, fromCurrency, toCurrency) => {
  if (fromCurrency === toCurrency) {
    return parseFloat(amount).toFixed(2);
  }

  const convertedAmount = await convertCurrencyApi(amount, fromCurrency, toCurrency);
  return parseFloat(convertedAmount).toFixed(2);
};

