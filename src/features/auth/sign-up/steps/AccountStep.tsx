import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Lock, Mail, User } from "lucide-react-native";
import { useEffect } from "react";
import { ScrollView, View } from "react-native";

import { Input } from "@/components/Input";
import { PasswordRequirements } from "@/features/auth/sign-up/components/PasswordRequirements";
import { PasswordStrengthBar } from "@/features/auth/sign-up/components/PasswordStrengthBar";
import { usePasswordStrength } from "@/hooks/usePasswordStrength";
import { SignUpHeader } from "@/features/auth/sign-up/components/Header";
import {
  type AccountFormData,
  accountSchema,
} from "@/features/auth/sign-up/schemas/register.schema";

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
  const {
    watch,
    control,
    formState: { errors, isValid },
  } = useForm<AccountFormData>({
    resolver: zodResolver(accountSchema),
    defaultValues: data,
    mode: "onChange",
  });

  useEffect(() => {
    onValidityChange?.(isValid);
  }, [isValid, onValidityChange]);

  const passwordValue = watch("password");
  const { score, label, color, requirements } = usePasswordStrength(
    passwordValue || "",
  );

  const requirementsList = [
    { label: "Mínimo de 8 caracteres", isValid: requirements.minLength },
    { label: "Pelo menos um número", isValid: requirements.hasNumber },
    { label: "Pelo menos um símbolo", isValid: requirements.hasSymbol },
    {
      label: "Pelo menos uma letra maiúscula",
      isValid: requirements.hasUppercase,
    },
  ];

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1">
        <SignUpHeader
          title="Crie sua conta"
          subtitle="Precisamos de algumas informações para começar"
        />

        <View className="gap-5">
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange: fieldOnChange, value } }) => (
              <Input
                type="default"
                label="Nome completo"
                placeholder="Digite seu nome"
                icon={<User size={20} color="#908F90" />}
                value={value}
                onChangeText={(text) => {
                  fieldOnChange(text);
                  onChange({ name: text });
                }}
                autoFocus
                returnKeyType="next"
                error={errors.name?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange: fieldOnChange, value } }) => (
              <Input
                label="Email"
                type="email"
                placeholder="seu@email.com"
                icon={<Mail size={20} color="#908F90" />}
                value={value}
                onChangeText={(text) => {
                  fieldOnChange(text);
                  onChange({ email: text });
                }}
                returnKeyType="next"
                autoCapitalize="none"
                keyboardType="email-address"
                error={errors.email?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange: fieldOnChange, value } }) => (
              <Input
                label="Senha"
                type="password"
                placeholder="Crie uma senha segura"
                icon={<Lock size={20} color="#908F90" />}
                value={value}
                onChangeText={(text) => {
                  fieldOnChange(text);
                  onChange({ password: text });
                }}
                returnKeyType="done"
                error={errors.password?.message}
              />
            )}
          />

          <View className="mt-2">
            <PasswordStrengthBar score={score} label={label} color={color} />
            <PasswordRequirements requirements={requirementsList} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
