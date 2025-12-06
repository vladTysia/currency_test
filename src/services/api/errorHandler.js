import { ERROR_TEXT } from '../../constants/errorTexts';

export const handleError = (error, defaultMessage = ERROR_TEXT.defaultError) => {
  if (error.message.includes('HTTP error')) {
    return ERROR_TEXT.serverError;
  }
  
  if (error.message.includes('Failed to fetch')) {
    return ERROR_TEXT.networkError;
  }

  return defaultMessage;
};

