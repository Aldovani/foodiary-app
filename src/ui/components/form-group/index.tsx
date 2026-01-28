import { theme } from "@ui/styles/theme";
import { cloneElement } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { AppText } from "../app-text";
import { styles } from "./styles";

type FormGroupProps = {
  children: React.ReactElement<{ error: boolean }>;
  label: string;
  error?: string;
  style?: StyleProp<ViewStyle>;
};

export function FormGroup({ children, label, error, style }: FormGroupProps) {
  return (
    <View style={[styles.container, style]}>
      <AppText weight="medium">{label}</AppText>
      {cloneElement(children, { error: !!error })}
      {error && (
        <AppText size="sm" color={theme.colors.support.red}>
          {error}
        </AppText>
      )}
    </View>
  );
}
