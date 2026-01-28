import { theme } from '@ui/styles/theme';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  containerHorizontal: {
    flexDirection: 'row',
  },
  item: {
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: theme.colors.gray[300],
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 16,
    alignItems: 'center',
    flexDirection: 'row',
  },
  selectedItem: {
    borderColor: theme.colors.lime[700],
    backgroundColor: theme.colors.lime['700/10'],
  },
  horizontalItem: {
    flexDirection: 'column',
    paddingVertical: 32,
    flex: 1,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: theme.colors.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedIcon: {
    backgroundColor: theme.colors['white/40'],
  },
  label: {
    letterSpacing: -0.24,
  },
  textCenter: {
    textAlign: 'center',
  },
  itemInfo: {
    gap: 2,
  },

});
