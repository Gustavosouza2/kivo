import { Controller, useForm } from "react-hook-form";
import { Lock } from "lucide-react-native";
import { View } from "react-native";

import { PasswordRequirements } from "@/features/auth/sign-up/components/PasswordRequirements";
import { PasswordStrengthBar } from "@/features/auth/sign-up/components/PasswordStrengthBar";
import { usePasswordStrength } from "@/hooks/usePasswordStrength";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

import {
  passwordSchema,
  type PasswordFormData,
} from "../schemas/register.schema";
import { SignUpHeader } from "../components/Header";

type PasswordStepProps = {
  onChange: (password: string) => void;
  onSubmit: () => void;
  value: string;
};

export function PasswordStep({
  value,
  onChange,
  onSubmit: onSubmitProp,
}: PasswordStepProps) {
  const {
    watch,
    control,
    handleSubmit,
    formState: { isValid, errors },
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: value },
    mode: "onChange",
  });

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

  const onSubmit = (data: PasswordFormData) => {
    onChange(data.password);
    onSubmitProp();
  };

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
              onSubmitEditing={handleSubmit(onSubmit)}
            />
          )}
        />

        <View className="mt-6">
          <PasswordStrengthBar score={score} label={label} color={color} />
          <PasswordRequirements requirements={requirementsList} />
        </View>
      </View>

      <View className="mt-auto pb-4">
        <Button
          title="Criar conta"
          variant="primary"
          onPress={handleSubmit(onSubmit)}
          disabled={!isValid}
        />
      </View>
    </View>
  );
}
