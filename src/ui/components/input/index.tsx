import { theme } from "@ui/styles/theme";
import { Ref, useState } from "react";
import { BlurEvent, FocusEvent, TextInput, TextInputProps } from "react-native";
import { inputVariants } from "./styles";

type BaseInputProps = Omit<TextInputProps, "readOnly">;

interface IInputProps extends BaseInputProps {
  error?: boolean;
  disabled?: boolean;
  InputComponent?: React.ComponentType<TextInputProps>;
  ref?: Ref<TextInput>;
  formatter?: (value: string) => string;
}

export function Input({
  style,
  onBlur,
  onFocus,
  error,
  disabled,
  InputComponent = TextInput,
  onChangeText,
  formatter,
  ...props
}: IInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  function handleFocus(event: FocusEvent) {
    setIsFocused(true);
    onFocus?.(event);
  }

  function handleBlur(event: BlurEvent) {
    setIsFocused(false);
    onBlur?.(event);
  }

  function handleChangeText(value: string) {
    const formattedValue = formatter?.(value) ?? value;
    onChangeText?.(formattedValue);
  }

  return (
    <InputComponent
      style={[
        inputVariants({
          status: error ? "error" : isFocused ? "focus" : "default",
          disabled: disabled ? "true" : "false",
        }),
        style,
      ]}
      readOnly={disabled}
      placeholderTextColor={theme.colors.gray[700]}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onChangeText={handleChangeText}
      {...props}
    />
  );
}
