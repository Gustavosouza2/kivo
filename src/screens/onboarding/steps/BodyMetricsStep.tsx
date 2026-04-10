import { Calendar, Ruler, Scale } from "lucide-react-native";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { View } from "react-native";

import { Input } from "@/components/ui/input/Input";

import { OnboardingHeader } from "../components/OnboardingHeader";
import {
  type BodyMetricsFormData,
  bodyMetricsSchema,
} from "../schemas/onboarding.schema";

type BodyMetricsStepProps = {
  onChange: (data: Partial<BodyMetricsStepProps["data"]>) => void;
  onValidityChange?: (isValid: boolean) => void;
  data: {
    heightCm: number | null;
    weightKg: number | null;
    age: number | null;
  };
};

function formatHeightForDisplay(heightCm: number | null): string {
  if (heightCm === null || heightCm === 0) return "";
  const meters = heightCm / 100;
  return meters.toString().replace(".", ",");
}

export function BodyMetricsStep({
  data,
  onChange,
  onValidityChange,
}: BodyMetricsStepProps) {
  const {
    control,
    formState: { errors, isValid },
  } = useForm<BodyMetricsFormData>({
    resolver: zodResolver(bodyMetricsSchema),
    defaultValues: {
      heightCm: data.heightCm ?? undefined,
      weightKg: data.weightKg ?? undefined,
      age: data.age ?? undefined,
    },
    mode: "onChange",
  });

  const [heightDisplay, setHeightDisplay] = useState(
    formatHeightForDisplay(data.heightCm),
  );

  useEffect(() => {
    onValidityChange?.(isValid);
  }, [isValid, onValidityChange]);

  return (
    <View className="flex-1">
      <OnboardingHeader
        title="Sobre você"
        subtitle="Precisamos conhecer melhor seu corpo para personalizar sua experiência"
      />

      <View className="gap-5 mt-4">
        <Controller
          control={control}
          name="age"
          render={({ field: { onChange: fieldOnChange, value } }) => (
            <Input
              type="default"
              label="Idade"
              placeholder="Ex: 25"
              icon={<Calendar size={20} color="#908F90" />}
              value={value?.toString() ?? ""}
              onChangeText={(text) => {
                const num = parseInt(text, 10);
                fieldOnChange(Number.isNaN(num) ? undefined : num);
                onChange({ age: Number.isNaN(num) ? null : num });
              }}
              keyboardType="number-pad"
              autoFocus
              returnKeyType="next"
              error={errors.age?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="heightCm"
          render={({ field: { onChange: fieldOnChange } }) => (
            <Input
              type="default"
              label="Altura (m)"
              placeholder="Ex: 1,75"
              icon={<Ruler size={20} color="#908F90" />}
              value={heightDisplay}
              onChangeText={(text) => {
                const cleaned = text.replace(",", ".");
                if (!/^[\d,]*\.?[,\d]*$/.test(text)) return;
                const num = parseFloat(cleaned);
                setHeightDisplay(text);
                if (text === "" || text === ",") {
                  fieldOnChange(undefined);
                  onChange({ heightCm: null });
                  return;
                }
                if (!Number.isNaN(num) && num > 0) {
                  fieldOnChange(num);
                  const cm = Math.round(num * 100);
                  onChange({ heightCm: cm });
                }
              }}
              keyboardType="decimal-pad"
              returnKeyType="next"
              error={errors.heightCm?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="weightKg"
          render={({ field: { onChange: fieldOnChange, value } }) => (
            <Input
              type="default"
              label="Peso (kg)"
              placeholder="Ex: 70"
              icon={<Scale size={20} color="#908F90" />}
              value={value?.toString() ?? ""}
              onChangeText={(text) => {
                const num = parseFloat(text);
                fieldOnChange(Number.isNaN(num) ? undefined : num);
                onChange({ weightKg: Number.isNaN(num) ? null : num });
              }}
              keyboardType="decimal-pad"
              returnKeyType="done"
              error={errors.weightKg?.message}
            />
          )}
        />
      </View>
    </View>
  );
}
