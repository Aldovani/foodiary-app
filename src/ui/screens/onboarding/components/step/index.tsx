import { AppText } from "@ui/components/app-text";
import { theme } from "@ui/styles/theme";
import React from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "./styles";

export function Step({ children }: { children?: React.ReactNode }) {
  const { bottom } = useSafeAreaInsets();

  return (
    <View
      style={[styles.container, { paddingBottom: bottom }]}
    >
      {children}
    </View>
  );
}

export function StepHeader({ children }: { children?: React.ReactNode }) {
  return <View style={styles.header}>{children}</View>;
}
export function StepTitle({ children }: { children?: string }) {
  return (
    <AppText size="3xl" weight="semiBold" style={styles.title}>
      {children}
    </AppText>
  );
}
export function StepSubtitle({ children }: { children?: string }) {
  return (
    <AppText style={styles.subtitle} color={theme.colors.gray[700]}>
      {children}
    </AppText>
  );
}

interface IStepContentProps {
  children?: React.ReactNode;
  position?: "end" | "center";
  style?: StyleProp<ViewStyle>;
}

export function StepContent({
  children,
  position = "end",
  style,
}: IStepContentProps) {
  return (
    <View
      style={[
        styles.content,
        position === "center" && styles.contentCenter,
        style,
      ]}
    >
      {children}
    </View>
  );
}

interface IStepFooterProps {
  children?: React.ReactNode;
  align?: "start" | "end";
}

export function StepFooter({ children, align = "end" }: IStepFooterProps) {
  return (
    <View
      style={[styles.footer, align === "end" && { alignItems: "flex-end" }]}
    >
      {children}
    </View>
  );
}
