import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, Mail, User } from "lucide-react-native";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button/Button";
import { Input } from "@/components/ui/input/Input";
import { usePasswordStrength } from "@/hooks/usePasswordStrength";

import { OnboardingHeader } from "../components/OnboardingHeader";
import { PasswordRequirements } from "../components/PasswordRequirements";
import { PasswordStrengthBar } from "../components/PasswordStrengthBar";
import { accountSchema } from "../schemas/onboarding.schema";

type AccountFormData = {
  name: string;
  email: string;
  password: string;
};

type AccountStepProps = {
  updateData: (data: AccountFormData) => void;
  data: AccountFormData;
  onNext: () => void;
};

export function AccountStep({ onNext, data, updateData }: AccountStepProps) {
  const insets = useSafeAreaInsets();
  const [showRequirements, setShowRequirements] = useState<boolean>(false);

  const {
    control,
    formState: { errors, isValid },
  } = useForm<AccountFormData>({
    resolver: zodResolver(accountSchema),
    reValidateMode: "onChange",
    defaultValues: {
      name: data.name,
      email: data.email,
      password: data.password,
    },
    criteriaMode: "all",
    mode: "onChange",
  });

  const values = useWatch({ control }) ?? "";
  const passwordStrength = usePasswordStrength(values.password ?? "");

  const handleNextStep = () => {
    updateData({
      name: values.name ?? "",
      email: values.email ?? "",
      password: values.password ?? "",
    });

    onNext();
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      keyboardVerticalOffset={insets.top + 20}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
      >
        <View className="flex-1">
          <OnboardingHeader
            title="Crie sua conta"
            subtitle="Precisamos de algumas informações para começar"
          />

          <View className="gap-4">
            <Controller
              control={control}
              name="name"
              render={({ field }) => (
                <Input
                  label="Nome completo"
                  value={field.value ?? ""}
                  error={errors.name?.message}
                  placeholder="Digite seu nome"
                  testID="onboarding-account-name-input"
                  icon={<User size={20} color="#908F90" />}
                  onChangeText={(text) => field.onChange(text)}
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field }) => (
                <Input
                  type="email"
                  label="Email"
                  autoCapitalize="none"
                  autoComplete="off"
                  textContentType="none"
                  importantForAutofill="no"
                  value={field.value ?? ""}
                  placeholder="seu@email.com"
                  keyboardType="email-address"
                  error={errors.email?.message}
                  testID="onboarding-account-email-input"
                  icon={<Mail size={20} color="#908F90" />}
                  onChangeText={(text) => field.onChange(text)}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field }) => (
                <View>
                  <Input
                    label="Senha"
                    type="password"
                    autoComplete="off"
                    autoCorrect={false}
                    returnKeyType="done"
                    importantForAutofill="no"
                    value={field.value ?? ""}
                    textContentType="oneTimeCode"
                    error={errors.password?.message}
                    placeholder="Crie uma senha segura"
                    onFocus={() => setShowRequirements(true)}
                    testID="onboarding-account-password-input"
                    icon={<Lock size={20} color="#908F90" />}
                    onChangeText={(text) => field.onChange(text)}
                  />
                  {(showRequirements || (values.password ?? "").length > 0) && (
                    <>
                      <PasswordStrengthBar {...passwordStrength} />
                      <PasswordRequirements
                        requirements={passwordStrength.requirementsLabels}
                      />
                    </>
                  )}
                </View>
              )}
            />
          </View>

          <View className="pt-24 mt-auto">
            <Button
              variant="primary"
              title="Continuar"
              disabled={!isValid}
              onPress={handleNextStep}
              testID="onboarding-account-continue-button"
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
