import { Controller, useForm } from "react-hook-form";
import { Mail } from "lucide-react-native";
import { View } from "react-native";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

import { type EmailFormData, emailSchema } from "../schemas/register.schema";
import { SignUpHeader } from "../components/Header";

type EmailStepProps = {
  onChange: (email: string) => void;
  onNext: () => void;
  value: string;
};

export function EmailStep({ value, onChange, onNext }: EmailStepProps) {
  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: value },
    mode: "onChange",
  });

  const onSubmit = (data: EmailFormData) => {
    onChange(data.email);
    onNext();
  };

  return (
    <View className="flex-1">
      <SignUpHeader
        title="Adicione seu email"
        subtitle="Precisamos dele para te dar mais segurança"
      />

      <View className="flex justify-center">
        <Controller
          control={control}
          name="email"
          render={({
            field: { onChange: fieldOnChange, value: fieldValue },
          }) => (
            <Input
              label="Email"
              type="email"
              placeholder="seu@email.com"
              icon={<Mail size={20} color="#908F90" />}
              value={fieldValue}
              onChangeText={(text) => {
                fieldOnChange(text);
                onChange(text);
              }}
              error={errors.email?.message}
              autoFocus
              returnKeyType="done"
              autoCapitalize="none"
              keyboardType="email-address"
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
