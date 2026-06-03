import { zodResolver } from '@hookform/resolvers/zod';
import { CalendarDays, Target } from 'lucide-react-native';
import { useEffect } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { View } from 'react-native';

import { Button } from '@/components/ui/button/Button';
import { Input } from '@/components/ui/input/Input';
import type { GoalsStepFormData, OnboardingFormData } from '@/types/onboarding';

import { OnboardingStepLayout } from '../components/OnboardingStepLayout';
import { useCompleteOnboarding } from '../hooks/useCompleteOnboarding';
import { goalsSchema } from '../schemas/onboarding.schema';

type GoalsStepProps = {
  updateData: (data: Partial<OnboardingFormData>) => void;
  data: OnboardingFormData;
  reset: () => void;
};

export function GoalsStep({ updateData, data, reset }: GoalsStepProps) {
  const {
    control,
    formState: { errors, isValid },
  } = useForm<GoalsStepFormData>({
    resolver: zodResolver(goalsSchema),
    reValidateMode: 'onChange',
    defaultValues: {
      goalDistanceKm: data.goalDistanceKm,
      daysPerWeek: data.daysPerWeek,
    },
    criteriaMode: 'all',
    mode: 'onChange',
  });
  const values = useWatch({ control });

  useEffect(() => {
    const subscription = setTimeout(() => {
      updateData({
        goalDistanceKm: values.goalDistanceKm ?? '',
        daysPerWeek: values.daysPerWeek ?? '',
      });
    }, 300);

    return () => clearTimeout(subscription);
  }, [values, updateData]);

  const { completeOnboarding, isPending } = useCompleteOnboarding({ data, reset });

  return (
    <OnboardingStepLayout
      title="Seus objetivos"
      subtitle="Defina suas metas para acompanharmos seu progresso"
      footer={
        <Button
          variant="primary"
          title="Criar conta"
          disabled={!isValid}
          isLoading={isPending}
          onPress={completeOnboarding}
          testID="onboarding-create-account-button"
        />
      }
    >
      <View className="gap-4 mt-4">
        <Controller
          control={control}
          name="goalDistanceKm"
          render={({ field }) => (
            <Input
              onlyNumbers
              maxLength={3}
              placeholder="Ex: 5km"
              keyboardType="number-pad"
              onChangeText={field.onChange}
              label="Meta de distância (km)"
              value={(field.value as string) ?? ''}
              error={errors.goalDistanceKm?.message}
              testID="onboarding-goals-distance-input"
              icon={<Target size={20} color="#908F90" />}
            />
          )}
        />

        <Controller
          control={control}
          name="daysPerWeek"
          render={({ field }) => (
            <Input
              onlyNumbers
              maxLength={1}
              placeholder="Ex: 3"
              keyboardType="number-pad"
              onChangeText={field.onChange}
              label="Dias de treino por semana"
              error={errors.daysPerWeek?.message}
              testID="onboarding-goals-days-input"
              value={(field.value as string) ?? ''}
              icon={<CalendarDays size={20} color="#908F90" />}
            />
          )}
        />
      </View>
    </OnboardingStepLayout>
  );
}
