import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { User } from "lucide-react-native";
import { View } from "react-native";

import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

import { type NameFormData, nameSchema } from "../schemas/register.schema";
import { SignUpHeader } from "../components/Header";

type NameStepProps = {
  onChange: (name: string) => void;
  onNext: () => void;
  value: string;
};

export function NameStep({ value, onChange, onNext }: NameStepProps) {
  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
  } = useForm<NameFormData>({
    resolver: zodResolver(nameSchema),
    defaultValues: { name: value },
    mode: "onChange",
  });

  const onSubmit = (data: NameFormData) => {
    onChange(data.name);
    onNext();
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

      <View className="pb-4 mt-auto">
        <Button
          title="Continuar"
          variant="primary"
          onPress={handleSubmit(onSubmit)}
          disabled={!isValid}
        />
      </View>
    </View>
  );
}
