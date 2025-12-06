import { colors } from '../config/colors';

export const appStyles = {
  mainContainer: {
    minHeight: '100vh',
    background: colors.gradients.background,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    py: 4,
    px: 2,
  },
  contentContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 3,
  },
};

