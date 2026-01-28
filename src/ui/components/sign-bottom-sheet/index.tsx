import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetTextInput,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import React from "react";
import { View } from "react-native";
import { AppText } from "../app-text";
import { Button } from "../button";
import { FormGroup } from "../form-group";
import { Input } from "../input";
import { ISignInBottomSheet } from "./ISign-in-bottom-sheet";
import { styles } from "./styles";
import { useSignBottomSheetController } from "./use-sign-bottom-sheet-controller";

interface ISignBottomSheetProps {
  ref: React.Ref<ISignInBottomSheet>;
}

export function SignBottomSheet({ ref }: ISignBottomSheetProps) {
  const {
    bottomSheetModalRef,
    safeAreaInsets,
    passwordInputRef,
    handleSubmit,
  } = useSignBottomSheetController(ref);

  return (
    <BottomSheetModalProvider>
      <BottomSheetModal ref={bottomSheetModalRef}>
        <BottomSheetView
          style={[
            styles.container,
            { paddingBottom: safeAreaInsets.bottom === 0 ? 24 : safeAreaInsets.bottom },
          ]}
        >
          <AppText size="3xl" weight="semiBold" style={styles.heading}>
            Entre em sua conta
          </AppText>

          <View style={styles.form}>
            <FormGroup label="Email">
              <Input
                InputComponent={BottomSheetTextInput}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
                returnKeyType="next"
                onSubmitEditing={() => passwordInputRef.current?.focus()}
              />
            </FormGroup>
            <FormGroup label="Senha">
              <Input
                InputComponent={BottomSheetTextInput}
                secureTextEntry
                autoCapitalize="none"
                autoComplete="current-password"
                autoCorrect={false}
                ref={passwordInputRef}
                returnKeyType="done"
                onSubmitEditing={handleSubmit}
              />
            </FormGroup>

            <Button onPress={handleSubmit}>Entrar</Button>
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    </BottomSheetModalProvider>
  );
}
