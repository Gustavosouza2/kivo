import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { User } from "lucide-react-native";
import { View, Vibration } from "react-native";

import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

import { type NameFormData, nameSchema } from "../schemas/register.schema";
import { SignUpHeader } from "../components/Header";

type NameStepProps = {
  onChange: (name: string) => void;
  value: string;
};

export function NameStep({ value, onChange }: NameStepProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<NameFormData>({
    resolver: zodResolver(nameSchema),
    defaultValues: { name: value },
    mode: "onChange",
  });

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
