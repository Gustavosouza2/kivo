import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Lock } from "lucide-react-native";
import { View } from "react-native";
import { useEffect } from "react";

import { PasswordRequirements } from "@/features/auth/sign-up/components/PasswordRequirements";
import { PasswordStrengthBar } from "@/features/auth/sign-up/components/PasswordStrengthBar";
import { usePasswordStrength } from "@/hooks/usePasswordStrength";
import { Input } from "@/components/Input";

import { SignUpHeader } from "../components/Header";
import {
  type PasswordFormData,
  passwordSchema,
} from "../schemas/register.schema";

type PasswordStepProps = {
  onChange: (password: string) => void;
  value: string;
  onValidityChange?: (isValid: boolean) => void;
};

export function PasswordStep({
  value,
  onChange,
  onValidityChange,
}: PasswordStepProps) {
  const {
    watch,
    control,
    formState: { errors, isValid },
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: value },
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
    <View className="flex-1">
      <SignUpHeader
        title="Crie a sua senha"
        subtitle="Use uma senha forte para proteger sua conta"
      />

      <View className="flex justify-center">
        <Controller
          control={control}
          name="password"
          render={({
            field: { onChange: fieldOnChange, value: fieldValue },
          }) => (
            <Input
              label="Senha"
              type="password"
              placeholder="Crie uma senha segura"
              icon={<Lock size={20} color="#908F90" />}
              value={fieldValue}
              onChangeText={(text) => {
                fieldOnChange(text);
                onChange(text);
              }}
              autoFocus
              returnKeyType="done"
              error={errors.password?.message}
            />
          )}
        />

        <View className="mt-6">
          <PasswordStrengthBar score={score} label={label} color={color} />
          <PasswordRequirements requirements={requirementsList} />
        </View>
      </View>
    </View>
  );
}
