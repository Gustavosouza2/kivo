import { Lock, Mail, User } from "lucide-react-native";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ScrollView, View } from "react-native";
import { useEffect, useState } from "react";

import { usePasswordStrength } from "@/hooks/usePasswordStrength";
import { Input } from "@/components/ui/input/Input";

import { PasswordRequirements } from "../components/PasswordRequirements";
import { PasswordStrengthBar } from "../components/PasswordStrengthBar";
import { OnboardingHeader } from "../components/OnboardingHeader";
import {
  type AccountFormData,
  accountSchema,
} from "../schemas/onboarding.schema";

type AccountStepProps = {
  data: {
    name: string;
    email: string;
    password: string;
  };
  onChange: (data: Partial<AccountStepProps["data"]>) => void;
  onValidityChange?: (isValid: boolean) => void;
};

export function AccountStep({
  data,
  onChange,
  onValidityChange,
}: AccountStepProps) {
  const [passwordValue, setPasswordValue] = useState<string>(data.password);
  const passwordStrength = usePasswordStrength(passwordValue);
  const [showRequirements, setShowRequirements] = useState<boolean>(false);

  const handlePasswordFocus = () => {
    setShowRequirements(true);
  };

  const {
    control,
    formState: { errors, isValid },
  } = useForm<AccountFormData>({
    resolver: zodResolver(accountSchema),
    reValidateMode: "onChange",
    defaultValues: data,
    criteriaMode: "all",
    mode: "onChange",
  });

  useEffect(() => {
    onValidityChange?.(isValid);
  }, [isValid, onValidityChange]);

  const requirements = [
    {
      label: "No mínimo 8 caracteres",
      isValid: passwordStrength.requirements.minLength,
    },
    {
      label: "Uma letra maiúscula",
      isValid: passwordStrength.requirements.hasUppercase,
    },
    {
      label: "Uma letra minúscula",
      isValid: passwordStrength.requirements.hasLowercase,
    },
    { label: "Um número", isValid: passwordStrength.requirements.hasNumber },
    { label: "Um símbolo", isValid: passwordStrength.requirements.hasSymbol },
  ];

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1">
        <OnboardingHeader
          title="Crie sua conta"
          subtitle="Precisamos de algumas informações para começar"
        />

        <View className="gap-5">
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange: fieldOnChange, value } }) => (
              <Input
                value={value}
                onChangeText={(text) => {
                  fieldOnChange(text);
                  onChange({ name: text });
                }}
                autoFocus
                label="Nome completo"
                error={errors.name?.message}
                placeholder="Digite seu nome"
                icon={<User size={20} color="#908F90" />}
              />
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange: fieldOnChange, value } }) => (
              <Input
                type="email"
                label="Email"
                value={value}
                onChangeText={(text) => {
                  fieldOnChange(text);
                  onChange({ email: text });
                }}
                autoCapitalize="none"
                placeholder="seu@email.com"
                keyboardType="email-address"
                error={errors.email?.message}
                icon={<Mail size={20} color="#908F90" />}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange: fieldOnChange, value } }) => (
              <View>
                <Input
                  label="Senha"
                  type="password"
                  value={value}
                  onChangeText={(text) => {
                    fieldOnChange(text);
                    setPasswordValue(text);
                    onChange({ password: text });
                  }}
                  returnKeyType="done"
                  onFocus={handlePasswordFocus}
                  error={errors.password?.message}
                  placeholder="Crie uma senha segura"
                  icon={<Lock size={20} color="#908F90" />}
                />
                {showRequirements && (
                  <>
                    <PasswordStrengthBar
                      score={passwordStrength.score}
                      label={passwordStrength.label}
                      color={passwordStrength.color}
                    />
                    <PasswordRequirements requirements={requirements} />
                  </>
                )}
              </View>
            )}
          />
        </View>
      </View>
    </ScrollView>
  );
}
