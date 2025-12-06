import { API_CONFIG } from '../../config/api';
import { ERROR_TEXT } from '../../constants/errorTexts';

export const fetchCurrencies = async () => {
  try {
    const url = `${API_CONFIG.CURRENCY_BEACON_BASE_URL}/currencies?api_key=${API_CONFIG.CURRENCY_BEACON_API_KEY}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(ERROR_TEXT.failedToFetchCurrencies);
    }
    
    const data = await response.json();
    
    if (!data || !data.response || !Array.isArray(data.response)) {
      throw new Error(ERROR_TEXT.noCurrenciesReceived);
    }
    
    const transformedData = data.response.map((currency) => ({
      code: currency.short_code,
      name: currency.name,
    }));
    
    if (!transformedData.length) {
      throw new Error(ERROR_TEXT.noCurrenciesReceived);
    }
    
    return transformedData;
  } catch (error) {
    throw error;
  }
};

