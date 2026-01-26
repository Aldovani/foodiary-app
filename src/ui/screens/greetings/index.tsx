import { ImageBackground, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import greetingBg from "@ui/assets/greetings-bg/image.png";

import { AuthStackNavigationProps } from "@app/navigation/auth-stack";
import { useNavigation } from "@react-navigation/native";
import { AppText } from "@ui/components/app-text";
import { Button } from "@ui/components/button";
import { Logo } from "@ui/components/logo";
import { SignBottomSheet } from "@ui/components/sign-bottom-sheet";
import { ISignInBottomSheet } from "@ui/components/sign-bottom-sheet/ISign-in-bottom-sheet";
import { theme } from "@ui/styles/theme";
import { useRef } from "react";
import { styles } from "./styles";

export function Greetings() {
  const signInBottomSheetRef = useRef<ISignInBottomSheet>(null);
  const navigation = useNavigation<AuthStackNavigationProps>();
  return (
    <>
      <ImageBackground
        source={greetingBg}
        resizeMode="cover"
        style={styles.container}
      >
        <SafeAreaView style={styles.content}>
          <Logo />

          <View style={styles.ctaContainer}>
            <AppText
              color={theme.colors.white}
              weight="semiBold"
              size="3xl"
              style={styles.heading}
            >
              Controle sua dieta de forma simples
            </AppText>
            <View style={styles.ctaContent}>
              <Button onPress={() => navigation.navigate("Onboarding")}>
                Criar Conta
              </Button>

              <View style={styles.signInContainer}>
                <AppText color={theme.colors.white}>Já tem conta?</AppText>
                <TouchableOpacity
                  onPress={() => signInBottomSheetRef.current?.open()}
                >
                  <AppText color={theme.colors.lime[500]} weight="medium">
                    Já tem conta?
                  </AppText>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </SafeAreaView>
      </ImageBackground>
      <SignBottomSheet ref={signInBottomSheetRef} />
    </>
  );
}
