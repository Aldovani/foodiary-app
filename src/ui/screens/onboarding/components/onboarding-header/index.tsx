import { Button } from "@ui/components/button";
import { theme } from "@ui/styles/theme";
import { ChevronLeftIcon } from "lucide-react-native";
import { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useOnboarding } from "../../context/use-onboarding";
import { TOTAL_STEPS } from "../../steps";
import { styles } from "./styles";

export function OnboardingHeader() {
  const { top } = useSafeAreaInsets();
  const { previousStep, currentIndex } = useOnboarding();

  const widthAnimation = useRef(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(widthAnimation.current, {
      toValue: (currentIndex + 1) * 100 / TOTAL_STEPS,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [currentIndex]);

  return (
    <View style={[styles.container, { marginTop: top }]}>
      <Button size="icon" variant="ghost" onPress={previousStep}>
        <ChevronLeftIcon size={20} color={theme.colors.black[700]} />
      </Button>

      <View style={styles.progressBarBackground}>
        <Animated.View
          style={[
            styles.progressBarForeground,
            {
              width: widthAnimation.current.interpolate({
                inputRange: [0, 100],
                outputRange: ["0%", "100%"],
              }),
            },
          ]}
        />
      </View>

      <View style={styles.rightActionPlaceholder} />
    </View>
  );
}
