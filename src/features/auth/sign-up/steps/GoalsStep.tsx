import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { CalendarDays, Target } from 'lucide-react-native';
import { useEffect } from 'react';
import { View } from 'react-native';

import { Input } from '@/components/Input';
import { SignUpHeader } from '@/features/auth/sign-up/components/Header';
import { type GoalsFormData, goalsSchema } from '@/features/auth/sign-up/schemas/register.schema';

type GoalsStepProps = {
  data: {
    goalDistanceKm: number | null;
    daysPerWeek: number | null;
  };
  onChange: (data: Partial<GoalsStepProps['data']>) => void;
  onValidityChange?: (isValid: boolean) => void;
};

export function GoalsStep({ data, onChange, onValidityChange }: GoalsStepProps) {
  const {
    control,
    formState: { errors, isValid },
  } = useForm<GoalsFormData>({
    resolver: zodResolver(goalsSchema),
    defaultValues: {
      goalDistanceKm: data.goalDistanceKm ?? undefined,
      daysPerWeek: data.daysPerWeek ?? undefined,
    },
    mode: 'onChange',
  });

  useEffect(() => {
    onValidityChange?.(isValid);
  }, [isValid, onValidityChange]);

  return (
    <View className="flex-1">
      <SignUpHeader
        title="Seus objetivos"
        subtitle="Defina suas metas para acompanharmos seu progresso"
      />

      <View className="gap-5 mt-4">
        <Controller
          control={control}
          name="goalDistanceKm"
          render={({ field: { onChange: fieldOnChange, value } }) => (
            <Input
              type="default"
              label="Meta de distância (km)"
              placeholder="Ex: 5"
              icon={<Target size={20} color="#908F90" />}
              value={value?.toString() ?? ''}
              onChangeText={(text) => {
                const num = parseFloat(text);
                fieldOnChange(Number.isNaN(num) ? undefined : num);
                onChange({ goalDistanceKm: Number.isNaN(num) ? null : num });
              }}
              keyboardType="decimal-pad"
              autoFocus
              returnKeyType="next"
              error={errors.goalDistanceKm?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="daysPerWeek"
          render={({ field: { onChange: fieldOnChange, value } }) => (
            <Input
              type="default"
              label="Dias de treino por semana"
              placeholder="Ex: 3"
              icon={<CalendarDays size={20} color="#908F90" />}
              value={value?.toString() ?? ''}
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
              keyboardType="number-pad"
              returnKeyType="done"
              error={errors.daysPerWeek?.message}
            />
          )}
        />
      </View>
    </View>
  );
}
