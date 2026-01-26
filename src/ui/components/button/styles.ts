import { theme } from '@ui/styles/theme';
import { createVariants, VariantsProps } from '@ui/styles/utils/create-variants';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    width: '100%',
  },
});

export const buttonStyles = createVariants({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  variants: {
    variant: {
      primary: {
        backgroundColor: theme.colors.lime[500],
      },
      secondary: {
        backgroundColor: theme.colors.gray[300],
      },
    },
    size: {
      default: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        width: '100%',
      },

      icon: {
        height: 48,
        width: 48,
      },
    },

    disabled: {
      true: {
        opacity: 0.6,
      },
      false: {
        opacity: 1,
      },
    },
  },
  defaultVariants: {
    disabled: 'false',
    variant: 'primary',
    size: 'default',
  },
});

export type ButtonVariants = VariantsProps<typeof buttonStyles>;
