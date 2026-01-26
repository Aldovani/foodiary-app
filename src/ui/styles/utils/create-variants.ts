import { ImageStyle, TextStyle, ViewStyle } from 'react-native';

type Style = ViewStyle | TextStyle | ImageStyle;

type Variants = {
  [variant: string]: {
    [variantName: string]: Style
  }
}

interface ICreateVariantsOptions<TVariants extends Variants> {
  base?: Style
  variants: TVariants;
  defaultVariants: {
    [K in keyof TVariants]?: keyof TVariants[K];
  }
}

export function createVariants<TVariants extends Variants>({ base = {}, variants, defaultVariants = {} }: ICreateVariantsOptions<TVariants>) {

  return (selectedVariants?: {
    [K in keyof TVariants]?: keyof TVariants[K];

  }) => {
    let styles = { ...base };
    for (const [variant, variantStyles] of Object.entries(variants)) {

      const variantName = selectedVariants?.[variant] ?? defaultVariants?.[variant];

      const selectedVariantStyles = variantStyles[variantName as keyof typeof variantStyles];

      styles = { ...styles, ...selectedVariantStyles };
    }

    return styles;
  };
}

export type VariantsProps<TVariants extends ReturnType<typeof createVariants>> = NonNullable<Parameters<TVariants>[0]>;
