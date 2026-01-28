import { theme } from "@ui/styles/theme";
import { createContext, use, useContext, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { AppText } from "../app-text";
import { styles } from "./styles";

interface IRadioGroupContextValue {
  value: string | null;
  setValue: (string: string | null) => void;
  isHorizontal?: boolean;
}

export const RadioGroupContext = createContext({} as IRadioGroupContextValue);

interface IRadioGroupProps {
  initialValue?: string | null;
  children?: React.ReactNode;
  orientation?: "horizontal" | "vertical";
}

export function RadioGroup({
  initialValue,
  children,
  orientation = "vertical",
}: IRadioGroupProps) {
  const [value, setValue] = useState<string | null>(initialValue || null);

  const isHorizontal = orientation === "horizontal";

  return (
    <RadioGroupContext.Provider value={{ value, setValue, isHorizontal }}>
      <View
        style={[styles.container, isHorizontal && styles.containerHorizontal]}
      >
        {children}
      </View>
    </RadioGroupContext.Provider>
  );
}

interface IRadioGroupItemProps {
  children?: React.ReactNode;
  value: string;
}

const RadioGroupItemContext = createContext({ isSelected: false });

export function RadioGroupItem({ children, value }: IRadioGroupItemProps) {
  const {
    setValue,
    value: selectedValue,
    isHorizontal,
  } = useContext(RadioGroupContext);

  const isSelected = selectedValue === value;

  return (
    <RadioGroupItemContext.Provider value={{ isSelected }}>
      <TouchableOpacity
        onPress={() => setValue(value)}
        style={[
          styles.item,
          isSelected && styles.selectedItem,
          isHorizontal && styles.horizontalItem,
        ]}
      >
        {children}
      </TouchableOpacity>
    </RadioGroupItemContext.Provider>
  );
}

export function RadioGroupIcon({ children }: { children: string }) {
  const { isSelected } = use(RadioGroupItemContext);

  return (
    <View style={[styles.icon, isSelected && styles.selectedIcon]}>
      <AppText>{children}</AppText>
    </View>
  );
}
export function RadioGroupLabel({ children }: { children: string }) {
  const { isHorizontal } = use(RadioGroupContext);
  return (
    <AppText
      weight="semiBold"
      style={[styles.label, isHorizontal && styles.textCenter]}
    >
      {children}
    </AppText>
  );
}
export function RadioGroupDescription({ children }: { children: string }) {
  const { isHorizontal } = use(RadioGroupContext);

  return (
    <AppText
      color={theme.colors.gray[700]}
      style={[ isHorizontal && styles.textCenter]}
      size="sm"
    >
      {children}
    </AppText>
  );
}

export function RadioGroupItemInfo({
  children,
}: {
  children: React.ReactNode;
}) {
  return <View style={styles.itemInfo}>{children}</View>;
}
