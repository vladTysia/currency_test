import { fetchCurrencies as fetchCurrenciesApi } from './api/currencyApi';

export const fetchCurrencies = async () => {
  return await fetchCurrenciesApi();
};

