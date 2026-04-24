import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, Ruler, Scale } from "lucide-react-native";
import { useEffect } from "react";
import { Controller, type Resolver, useForm } from "react-hook-form";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { z } from "zod";
import { Input } from "@/components/ui/input/Input";

import { OnboardingHeader } from "../components/OnboardingHeader";
import { bodyMetricsSchema } from "../schemas/onboarding.schema";

type BodyMetricsFormData = z.infer<typeof bodyMetricsSchema>;

type BodyMetricsStepProps = {
  onChange: (data: Partial<BodyMetricsStepProps["data"]>) => void;
  onValidityChange?: (isValid: boolean) => void;
  data: {
    heightCm: number | null;
    weightKg: number | null;
    age: number | null;
  };
};

export function BodyMetricsStep({
  data,
  onChange,
  onValidityChange,
}: BodyMetricsStepProps) {
  const {
    control,
    formState: { errors, isValid },
  } = useForm<BodyMetricsFormData>({
    resolver: zodResolver(bodyMetricsSchema) as Resolver<BodyMetricsFormData>,
    defaultValues: {
      heightCm: data.heightCm ?? undefined,
      weightKg: data.weightKg ?? undefined,
      age: data.age ?? undefined,
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (onValidityChange) onValidityChange(isValid);
  }, [isValid, onValidityChange]);

  const insets = useSafeAreaInsets();

  const handleNumericChange = (
    text: string,
    fieldOnChange: (value: number | undefined) => void,
  ) => {
    let digits = text.replace(/\D/g, "");
    digits = digits.slice(0, 3);

    if (!digits) {
      fieldOnChange(undefined);
      return;
    }

    const num = parseInt(digits, 10);
    fieldOnChange(num);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
      keyboardVerticalOffset={insets.top + 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: insets.bottom + 24,
          }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1">
            <OnboardingHeader
              title="Sobre você"
              subtitle="Precisamos conhecer melhor seu corpo para personalizar sua experiência"
            />

            <View className="gap-4 mt-4">
              <Controller
                control={control}
                name="age"
                render={({ field: { onChange: fieldOnChange, value } }) => (
                  <Input
                    label="Idade"
                    maxLength={3}
                    placeholder="Ex: 25"
                    keyboardType="number-pad"
                    error={errors.age?.message}
                    value={value?.toString() ?? ""}
                    icon={<Calendar size={20} color="#908F90" />}
                    onChangeText={(text) => {
                      handleNumericChange(text, fieldOnChange);
                      const digits = text.replace(/\D/g, "").slice(0, 3);
                      onChange({ age: digits ? parseInt(digits, 10) : null });
                    }}
                  />
                )}
              />

              <Controller
                control={control}
                name="heightCm"
                render={({ field: { onChange: fieldOnChange, value } }) => (
                  <Input
                    maxLength={3}
                    label="Altura (cm)"
                    placeholder="Ex: 175"
                    keyboardType="number-pad"
                    value={value?.toString() ?? ""}
                    error={errors.heightCm?.message}
                    icon={<Ruler size={20} color="#908F90" />}
                    onChangeText={(text) => {
                      handleNumericChange(text, fieldOnChange);
                      const digits = text.replace(/\D/g, "").slice(0, 3);
                      onChange({
                        heightCm: digits ? parseInt(digits, 10) : null,
                      });
                    }}
                  />
                )}
              />

              <Controller
                control={control}
                name="weightKg"
                render={({ field: { onChange: fieldOnChange, value } }) => (
                  <Input
                    label="Peso (kg)"
                    placeholder="Ex: 70"
                    value={value?.toString() ?? ""}
                    onChangeText={(text) => {
                      const num = parseFloat(text);
                      fieldOnChange(Number.isNaN(num) ? undefined : num);
                      onChange({ weightKg: Number.isNaN(num) ? null : num });
                    }}
                    maxLength={3}
                    keyboardType="decimal-pad"
                    error={errors.weightKg?.message}
                    icon={<Scale size={20} color="#908F90" />}
                  />
                )}
              />
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
