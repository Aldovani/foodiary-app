import { Button } from "@ui/components/button";
import {
  RadioGroup,
  RadioGroupDescription,
  RadioGroupIcon,
  RadioGroupItem,
  RadioGroupItemInfo,
  RadioGroupLabel,
} from "@ui/components/radio-group";
import { theme } from "@ui/styles/theme";
import { ArrowRightIcon } from "lucide-react-native";
import {
  Step,
  StepContent,
  StepFooter,
  StepHeader,
  StepTitle,
} from "../components/step";
import { useOnboarding } from "../context/use-onboarding";

export enum ActivityLevel {
  SEDENTARY = "SEDENTARY",
  LIGHTLY_ACTIVE = "LIGHTLY_ACTIVE",
  MODERATELY_ACTIVE = "MODERATELY_ACTIVE",
  VERY_ACTIVE = "VERY_ACTIVE",
  EXTRA_ACTIVE = "EXTRA_ACTIVE",
}

export function ActivityLevelStep() {
  const { nextStep } = useOnboarding();

  return (
    <Step>
      <StepHeader>
        <StepTitle>Qual seu nível de atividade?</StepTitle>
      </StepHeader>

      <StepContent>
        <RadioGroup>
          <RadioGroupItem value={ActivityLevel.SEDENTARY}>
            <RadioGroupIcon>🪑</RadioGroupIcon>
            <RadioGroupItemInfo>
              <RadioGroupLabel>Sedentário</RadioGroupLabel>
              <RadioGroupDescription>Não me exercito</RadioGroupDescription>
            </RadioGroupItemInfo>
          </RadioGroupItem>
          <RadioGroupItem value={ActivityLevel.LIGHTLY_ACTIVE}>
            <RadioGroupIcon>🚶‍♂️</RadioGroupIcon>
            <RadioGroupItemInfo>
              <RadioGroupLabel>Leve</RadioGroupLabel>
              <RadioGroupDescription>
                1 a 2 vezes por semana
              </RadioGroupDescription>
            </RadioGroupItemInfo>
          </RadioGroupItem>
          <RadioGroupItem value={ActivityLevel.MODERATELY_ACTIVE}>
            <RadioGroupIcon>🏃‍♀️</RadioGroupIcon>
            <RadioGroupItemInfo>
              <RadioGroupLabel>Moderado</RadioGroupLabel>
              <RadioGroupDescription>
                3 a 5 vezes por semana
              </RadioGroupDescription>
            </RadioGroupItemInfo>
          </RadioGroupItem>
          <RadioGroupItem value={ActivityLevel.VERY_ACTIVE}>
            <RadioGroupIcon>🏋️‍♂️</RadioGroupIcon>
            <RadioGroupItemInfo>
              <RadioGroupLabel>Pesado</RadioGroupLabel>
              <RadioGroupDescription>
               6 a 7 vezes por semana
              </RadioGroupDescription>
            </RadioGroupItemInfo>
          </RadioGroupItem>
          <RadioGroupItem value={ActivityLevel.EXTRA_ACTIVE}>
            <RadioGroupIcon>🤸‍♀️</RadioGroupIcon>
            <RadioGroupItemInfo>
              <RadioGroupLabel>Atleta</RadioGroupLabel>
              <RadioGroupDescription>
                2 vezes por semana
              </RadioGroupDescription>
            </RadioGroupItemInfo>
          </RadioGroupItem>
        </RadioGroup>
      </StepContent>

      <StepFooter>
        <Button size="icon" onPress={nextStep}>
          <ArrowRightIcon size={20} color={theme.colors.black[700]} />
        </Button>
      </StepFooter>
    </Step>
  );
}
