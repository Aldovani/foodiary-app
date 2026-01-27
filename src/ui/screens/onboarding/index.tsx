import { OnboardingStack } from "@app/navigation/onboarding-stack";
import { AppText } from "@ui/components/app-text";
import { View } from "react-native";
import { OnboardingProvider } from "./context/onboarding-provider";

export function Onboarding() {
  return (
    <OnboardingProvider>
      <View>
        <AppText size="3xl">Welcome to the Onboarding Screen</AppText>
        <OnboardingStack />
      </View>
    </OnboardingProvider>
  );
}
