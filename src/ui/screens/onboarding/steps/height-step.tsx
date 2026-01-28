import { Button } from "@ui/components/button";
import { FormGroup } from "@ui/components/form-group";
import { Input } from "@ui/components/input";
import { theme } from "@ui/styles/theme";
import { formatDecimal } from "@ui/utils/format-decimal";
import { ArrowRightIcon } from "lucide-react-native";
import {
  Step,
  StepContent,
  StepFooter,
  StepHeader,
  StepSubtitle,
  StepTitle,
} from "../components/step";
import { useOnboarding } from "../context/use-onboarding";

export function HeightStep() {
  const { nextStep } = useOnboarding();

  return (
    <Step>
      <StepHeader>
        <StepTitle>Qual a sua altura?</StepTitle>
        <StepSubtitle>Cada faixa etária responde de forma única</StepSubtitle>
      </StepHeader>

      <StepContent position="center">
        <FormGroup label="Altura" style={{ width: "100%" }}>
          <Input
            placeholder="175"
            keyboardType="numeric"
            formatter={formatDecimal}
            autoFocus
          />
        </FormGroup>
      </StepContent>

      <StepFooter>
        <Button size="icon" onPress={nextStep}>
          <ArrowRightIcon size={20} color={theme.colors.black[700]} />
        </Button>
      </StepFooter>
    </Step>
  );
}
