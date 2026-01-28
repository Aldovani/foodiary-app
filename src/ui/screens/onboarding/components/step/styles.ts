import { theme } from '@ui/styles/theme';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  header: {
    gap: 8,
    paddingHorizontal: 24,
  },
  title: {
    textAlign: 'center',
    letterSpacing: -0.32,
  },
  subtitle: {
    textAlign: 'center',
  },
  content: {
    flex: 1,
    marginBottom: 24,
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
  },
  contentCenter: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    paddingHorizontal: 24,
  },
});
