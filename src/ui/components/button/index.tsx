import { Platform, Pressable, View } from "react-native";

import { AppText } from "../app-text";
  import { buttonStyles, styles, type ButtonVariants } from "./styles";

type ButtonProps = React.ComponentProps<typeof Pressable> &
  Omit<ButtonVariants, "disabled">;

export function Button({
  children,
  size,
  variant,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const childrenEl =
    typeof children === "string" ? (
      <AppText weight="medium">{children}</AppText>
    ) : (
      children
    );

  return (
    <View style={styles.wrapper}>
      <Pressable
        style={({ pressed }) => [
          buttonStyles({
            size,
            variant,
            disabled: disabled ? "true" : "false",
          }),
          pressed && Platform.OS === "ios" && { opacity: 0.7 },
          typeof style === "function" ? style({ pressed }) : style,
        ]}
        disabled={disabled}
        android_ripple={{ color: "rgba(0,0,0,0.1)" }}
        {...props}
      >
        {childrenEl}
      </Pressable>
    </View>
  );
}
