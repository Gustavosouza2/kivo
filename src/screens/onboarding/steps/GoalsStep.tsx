import { zodResolver } from '@hookform/resolvers/zod';
import { CalendarDays, Target } from 'lucide-react-native';
import type { Resolver } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { z } from 'zod';
import { Input } from '@/components/ui/input/Input';
import { parseNumber } from '@/utils/parse-number';
import { OnboardingHeader } from '../components/OnboardingHeader';
import { goalsSchema } from '../schemas/onboarding.schema';

type GoalsFormData = z.infer<typeof goalsSchema>;

type GoalsStepProps = {
  data: {
    goalDistanceKm: number | null;
    daysPerWeek: number | null;
  };
  onChange: (data: Partial<GoalsStepProps['data']>) => void;
};

export function GoalsStep({ data, onChange }: GoalsStepProps) {
  const {
    control,
    formState: { errors },
  } = useForm<GoalsFormData>({
    resolver: zodResolver(goalsSchema) as Resolver<GoalsFormData>,
    defaultValues: {
      goalDistanceKm: data.goalDistanceKm ?? undefined,
      daysPerWeek: data.daysPerWeek ?? undefined,
    },
    mode: 'onChange',
    reValidateMode: 'onChange',
  });

  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      keyboardVerticalOffset={insets.top + 20}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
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
              render={({ field }) => (
                <Input
                  onChangeText={(text) => {
                    const parsed = parseNumber(text);
                    field.onChange(parsed);
                    onChange({ goalDistanceKm: parsed ?? null });
                  }}
                  autoFocus
                  maxLength={2}
                  placeholder="Ex: 5km"
                  keyboardType="decimal-pad"
                  label="Meta de distância (km)"
                  value={field.value?.toString() ?? ''}
                  error={errors.goalDistanceKm?.message}
                  icon={<Target size={20} color="#908F90" />}
                />
              )}
            />

            <Controller
              control={control}
              name="daysPerWeek"
              render={({ field }) => (
                <Input
                  value={field.value?.toString() ?? ''}
                  onChangeText={(text) => {
                    const parsed = parseNumber(text);
                    const normalized = parsed === undefined ? undefined : Math.min(parsed, 7);
                    field.onChange(normalized);
                    onChange({ daysPerWeek: normalized ?? null });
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
