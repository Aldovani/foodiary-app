import RNDateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { AppText } from "@ui/components/app-text";
import { Button } from "@ui/components/button";
import { theme } from "@ui/styles/theme";
import { ArrowRightIcon } from "lucide-react-native";
import { useState } from "react";
import { Platform, TouchableOpacity } from "react-native";
import {
  Step,
  StepContent,
  StepFooter,
  StepHeader,
  StepSubtitle,
  StepTitle,
} from "../components/step";
import { useOnboarding } from "../context/use-onboarding";

export function BirthDateStep() {
  const { nextStep } = useOnboarding();
  const [date, setDate] = useState(new Date());

  function handleSelectDate(_event: DateTimePickerEvent, newDate?: Date) {
    if (!newDate) {
      return;
    }
    setDate(newDate);

    if (Platform.OS === "android") {
      setIsDatePickerVisible(false);
    }
  }

  const [isDatePickerVisible, setIsDatePickerVisible] = useState(true);
  return (
    <Step>
      <StepHeader>
        <StepTitle>Que dia você nasceu?</StepTitle>
        <StepSubtitle>Cada faixa etária responde de forma única</StepSubtitle>
      </StepHeader>

      <StepContent position="center">
        {isDatePickerVisible && (
          <RNDateTimePicker
            mode="date"
            value={date}
            display="spinner"
            onChange={handleSelectDate}
          />
        )}

        {Platform.OS === "android" && (
          <TouchableOpacity onPress={() => setIsDatePickerVisible(true)}>
            <AppText
              size="3xl"
              weight="semiBold"
              color={theme.colors.gray[600]}
            >
              {formatDate(date)}
            </AppText>
          </TouchableOpacity>
        )}
      </StepContent>

      <StepFooter>
        <Button size="icon" onPress={nextStep}>
          <ArrowRightIcon size={20} color={theme.colors.black[700]} />
        </Button>
      </StepFooter>
    </Step>
  );
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}
