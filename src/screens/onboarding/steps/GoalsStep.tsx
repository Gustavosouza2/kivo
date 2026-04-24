import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Target } from "lucide-react-native";
import { useEffect } from "react";
import type { Resolver } from "react-hook-form";
import { Controller, useForm } from "react-hook-form";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { z } from "zod";
import { Input } from "@/components/ui/input/Input";
import { OnboardingHeader } from "../components/OnboardingHeader";
import { goalsSchema } from "../schemas/onboarding.schema";

type GoalsFormData = z.infer<typeof goalsSchema>;

type GoalsStepProps = {
  data: {
    goalDistanceKm: number | null;
    daysPerWeek: number | null;
  };
  onChange: (data: Partial<GoalsStepProps["data"]>) => void;
  onValidityChange?: (isValid: boolean) => void;
};

export function GoalsStep({
  data,
  onChange,
  onValidityChange,
}: GoalsStepProps) {
  const {
    control,
    formState: { errors, isValid },
  } = useForm<GoalsFormData>({
    resolver: zodResolver(goalsSchema) as Resolver<GoalsFormData>,
    defaultValues: {
      goalDistanceKm: data.goalDistanceKm ?? undefined,
      daysPerWeek: data.daysPerWeek ?? undefined,
    },
    mode: "onChange",
  });

  useEffect(() => {
    onValidityChange?.(isValid);
  }, [isValid, onValidityChange]);

  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
      keyboardVerticalOffset={insets.top + 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1">
          <OnboardingHeader
            title="Seus objetivos"
            subtitle="Defina suas metas para acompanharmos seu progresso"
          />

          <View className="gap-4 mt-4">
            <Controller
              control={control}
              name="goalDistanceKm"
              render={({ field: { onChange: fieldOnChange, value } }) => (
                <Input
                  onChangeText={(text) => {
                    const num = parseFloat(text);
                    fieldOnChange(Number.isNaN(num) ? undefined : num);
                    onChange({
                      goalDistanceKm: Number.isNaN(num) ? null : num,
                    });
                  }}
                  autoFocus
                  maxLength={2}
                  placeholder="Ex: 5km"
                  keyboardType="decimal-pad"
                  label="Meta de distância (km)"
                  value={value?.toString() ?? ""}
                  error={errors.goalDistanceKm?.message}
                  icon={<Target size={20} color="#908F90" />}
                />
              )}
            />

            <Controller
              control={control}
              name="daysPerWeek"
              render={({ field: { onChange: fieldOnChange, value } }) => (
                <Input
                  value={value?.toString() ?? ""}
                  onChangeText={(text) => {
                    const num = parseInt(text, 10);
                    if (num > 7) {
                      fieldOnChange(7);
                      onChange({ daysPerWeek: 7 });
                      return;
                    }
                    fieldOnChange(Number.isNaN(num) ? undefined : num);
                    onChange({ daysPerWeek: Number.isNaN(num) ? null : num });
                  }}
                  maxLength={2}
                  placeholder="Ex: 3"
                  keyboardType="number-pad"
                  label="Dias de treino por semana"
                  error={errors.daysPerWeek?.message}
                  icon={<CalendarDays size={20} color="#908F90" />}
                />
              )}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
