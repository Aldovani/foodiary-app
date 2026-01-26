import { theme } from "@ui/styles/theme";
import { cloneElement } from "react";
import { View } from "react-native";
import { AppText } from "../app-text";
import { styles } from "./styles";

type FormGroupProps = {
  children: React.ReactElement<{ error: boolean }>;
  label: string;
  error?: string;
};

export function FormGroup({ children, label, error }: FormGroupProps) {
  return (
    <View style={styles.container}>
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
