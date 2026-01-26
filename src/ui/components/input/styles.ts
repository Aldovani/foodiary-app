import { theme } from '@ui/styles/theme';
import { createVariants } from '@ui/styles/utils/create-variants';

export const inputVariants = createVariants({
  base: {
    backgroundColor: theme.colors.white,
    borderStyle: 'solid',
    borderWidth: 1,
    borderRadius: 10,
    height: 52,
    paddingHorizontal: 14,
    color: theme.colors.gray[700],
    fontSize: theme.fontSize.base,
    fontFamily: theme.fontFamily.sans.regular,
  },

  variants: {
    status: {
      default: {
        borderColor: theme.colors.gray[400],
      },
      focus: {
        borderColor: theme.colors.gray[700],

      },
      error: {
        borderColor: theme.colors.support.red,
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
    status: 'default',
    disabled: 'false',
  },
});
