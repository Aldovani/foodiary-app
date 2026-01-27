import { theme } from '@ui/styles/theme';
import { createVariants, VariantsProps } from '@ui/styles/utils/create-variants';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

  content: {
    gap: 10,
    alignItems: 'center',
  },
});

export const buttonStyles = createVariants({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    overflow: 'hidden',
  },

  variants: {
    variant: {
      primary: {
        backgroundColor: theme.colors.lime[500],
      },
      secondary: {
        backgroundColor: theme.colors.gray[300],
      },
      ghost: {
        backgroundColor: 'transparent',
      },
    },
    size: {
      default: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        minHeight: 52,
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
