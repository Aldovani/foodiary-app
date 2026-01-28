import { AuthStackNavigationProps } from "@app/navigation/auth-stack";
import { onboardingNavigation } from "@app/navigation/onboarding-stack";
import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { OnboardingContext } from ".";
import { orderedSteps } from "../steps";

type OnboardingProviderProps = {
  children: React.ReactNode;
};

export function OnboardingProvider({ children }: OnboardingProviderProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const { goBack } = useNavigation<AuthStackNavigationProps>();
  const nextStep = useCallback(() => {
    const nextStepIndex = currentStepIndex + 1;
    const nextStep = orderedSteps[nextStepIndex];

    if (!nextStep) {
      return;
    }

    onboardingNavigation.navigate(nextStep);
    setCurrentStepIndex(nextStepIndex);
  }, [currentStepIndex]);

  const previousStep = useCallback(() => {
    const previousStepIndex = currentStepIndex - 1;

    if (!onboardingNavigation.canGoBack()) {
      goBack();
      return;
    }
    onboardingNavigation.goBack();

    setCurrentStepIndex(previousStepIndex);
  }, [currentStepIndex]);

  return (
    <OnboardingContext.Provider
      value={{ currentIndex: currentStepIndex, nextStep, previousStep }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}
