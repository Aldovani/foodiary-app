import { createContext } from "react";

interface IOnboardingContextValue {
  currentIndex: number;
  nextStep: () => void;
  previousStep: () => void;
}

export const OnboardingContext= createContext({} as IOnboardingContextValue);
