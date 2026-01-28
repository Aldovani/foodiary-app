import { Button } from "@ui/components/button";
import { FormGroup } from "@ui/components/form-group";
import { Input } from "@ui/components/input";
import { useRef } from "react";
import { TextInput } from "react-native";
import {
  Step,
  StepContent,
  StepFooter,
  StepHeader,
  StepSubtitle,
  StepTitle,
} from "../components/step";

export function CreateAccountStep() {
  const emailInputRef = useRef<TextInput>(null);
  const passwordInputRef = useRef<TextInput>(null);
  const confirmPasswordInputRef = useRef<TextInput>(null);

  function handleSubmit() {}

  return (
    <Step>
      <StepHeader>
        <StepTitle>Crie sua conta?</StepTitle>
        <StepSubtitle>Para poder visualizar seu progresso</StepSubtitle>
      </StepHeader>

      <StepContent style={{ gap: 24 }}>
        <FormGroup label="Nome" style={{ width: "100%" }}>
          <Input
            placeholder="João Silva"
            autoFocus
            onSubmitEditing={() => emailInputRef.current?.focus()}
            returnKeyType="next"
            autoCapitalize="words"
            autoComplete="name"
            autoCorrect={false}

          />
        </FormGroup>
        <FormGroup label="Email" style={{ width: "100%" }}>
          <Input
            placeholder="joaosilva@gmail.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect={false}
            ref={emailInputRef}
            returnKeyType="next"
            onSubmitEditing={() => passwordInputRef.current?.focus()}
          />
        </FormGroup>
        <FormGroup label="Senha" style={{ width: "100%" }}>
          <Input
            placeholder="Mínimo 8 caracteres"
            autoComplete="new-password"
            autoCorrect={false}
            secureTextEntry
            autoCapitalize="none"
            ref={passwordInputRef}
            returnKeyType="next"
            onSubmitEditing={() => confirmPasswordInputRef.current?.focus()}
          />
        </FormGroup>
        <FormGroup label="Confirmar Senha" style={{ width: "100%" }}>
          <Input
            placeholder="Mínimo 8 caracteres"
            autoComplete="new-password"
            autoCorrect={false}
            secureTextEntry
            autoCapitalize="none"
            returnKeyType="done"
            ref={confirmPasswordInputRef}
            onSubmitEditing={handleSubmit}
          />
        </FormGroup>
      </StepContent>

      <StepFooter align="start">
        <Button>Criar conta</Button>
      </StepFooter>
    </Step>
  );
}
