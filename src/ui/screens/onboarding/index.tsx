import { OnboardingStack } from "@app/navigation/onboarding-stack";
import { theme } from "@ui/styles/theme";
import { View } from "react-native";
import { OnboardingHeader } from "./components/onboarding-header";
import { OnboardingProvider } from "./context/onboarding-provider";

export function Onboarding() {
  return (
    <OnboardingProvider>
      <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
        <OnboardingHeader />
        <OnboardingStack />
      </View>
    </OnboardingProvider>
  );
}
