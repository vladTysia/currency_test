import { API_CONFIG } from '../../config/api';
import { handleError } from './errorHandler';
import { ERROR_TEXT } from '../../constants/errorTexts';

export const convertCurrency = async (amount, fromCurrency, toCurrency) => {
  try {
    const url = `${API_CONFIG.CURRENCY_BEACON_BASE_URL}/convert?api_key=${API_CONFIG.CURRENCY_BEACON_API_KEY}&from=${fromCurrency}&to=${toCurrency}&amount=${amount}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(ERROR_TEXT.failedToConvertCurrency);
    }
    
    const data = await response.json();
    const convertedAmount = data?.response?.value;
    
    if (!convertedAmount) {
      throw new Error(ERROR_TEXT.invalidConversionResponse);
    }
    
    return convertedAmount;
  } catch (error) {
    throw new Error(handleError(error, ERROR_TEXT.failedToConvertCurrency));
  }
};

