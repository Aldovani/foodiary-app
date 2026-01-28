import { OnboardingStack } from "@app/navigation/onboarding-stack";
import { theme } from "@ui/styles/theme";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { OnboardingHeader } from "./components/onboarding-header";
import { OnboardingProvider } from "./context/onboarding-provider";

export function Onboarding() {
  return (
    <OnboardingProvider>
      <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
        <KeyboardAvoidingView
          style={{ flex: 1, backgroundColor: theme.colors.support.red }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <OnboardingHeader />
          <OnboardingStack />
        </KeyboardAvoidingView>
      </View>
    </OnboardingProvider>
  );
}
