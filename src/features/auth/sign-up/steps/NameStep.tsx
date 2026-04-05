import { Controller, useForm } from "react-hook-form";
import { Vibration, View } from "react-native";
import { User } from "lucide-react-native";
import { useEffect } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/Input";

import { type NameFormData, nameSchema } from "../schemas/register.schema";
import { SignUpHeader } from "../components/Header";

type NameStepProps = {
  value: string;
  onChange: (name: string) => void;
  onValidityChange?: (isValid: boolean) => void;
};

export function NameStep({ value, onChange, onValidityChange }: NameStepProps) {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<NameFormData>({
    resolver: zodResolver(nameSchema),
    defaultValues: { name: value },
    mode: "onChange",
  });

  useEffect(() => {
    onValidityChange?.(isValid);
  }, [isValid, onValidityChange]);

  const onSubmit = (data: NameFormData) => {
    onChange(data.name);
    Vibration.vibrate(500);
  };

  return (
    <View className="flex-1">
      <SignUpHeader
        title="Adicione seu nome"
        subtitle="Como devemos chamar você?"
      />
      <View className="flex justify-center">
        <Controller
          control={control}
          name="name"
          render={({
            field: { onChange: fieldOnChange, value: fieldValue },
          }) => (
            <Input
              type="default"
              label="Nome completo"
              placeholder="Digite seu nome"
              icon={<User size={20} color="#908F90" />}
              value={fieldValue}
              onChangeText={(text) => {
                fieldOnChange(text);
                onChange(text);
              }}
              autoFocus
              returnKeyType="done"
              error={errors.name?.message}
              onSubmitEditing={handleSubmit(onSubmit)}
            />
          )}
        />
      </View>
    </View>
  );
}
