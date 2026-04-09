import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Calendar, Ruler, Scale } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { Input } from '@/components/Input';
import { SignUpHeader } from '@/features/auth/sign-up/components/Header';
import {
  type PersonalInfoFormData,
  personalInfoSchema,
} from '@/features/auth/sign-up/schemas/register.schema';

type PersonalInfoStepProps = {
  data: {
    height: number | null;
    weight: number | null;
    age: number | null;
  };
  onChange: (data: Partial<PersonalInfoStepProps['data']>) => void;
  onValidityChange?: (isValid: boolean) => void;
};

function formatHeightForDisplay(heightCm: number | null): string {
  if (heightCm === null || heightCm === 0) return '';
  const meters = heightCm / 100;
  return meters.toString().replace('.', ',');
}

export function PersonalInfoStep({ data, onChange, onValidityChange }: PersonalInfoStepProps) {
  const {
    control,
    formState: { errors, isValid },
  } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      height: data.height ?? undefined,
      weight: data.weight ?? undefined,
      age: data.age ?? undefined,
    },
    mode: 'onChange',
  });

  const [heightDisplay, setHeightDisplay] = useState(formatHeightForDisplay(data.height));

  useEffect(() => {
    onValidityChange?.(isValid);
  }, [isValid, onValidityChange]);

  return (
    <View className="flex-1">
      <SignUpHeader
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
              value={value?.toString() ?? ''}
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
          name="height"
          render={({ field: { onChange: fieldOnChange } }) => (
            <Input
              type="default"
              label="Altura (m)"
              placeholder="Ex: 1,75"
              icon={<Ruler size={20} color="#908F90" />}
              value={heightDisplay}
              onChangeText={(text) => {
                const cleaned = text.replace(',', '.');
                if (!/^[\d,]*\.?[,\d]*$/.test(text)) return;
                const num = parseFloat(cleaned);
                setHeightDisplay(text);
                if (text === '' || text === ',') {
                  fieldOnChange(undefined);
                  onChange({ height: null });
                  return;
                }
                if (!Number.isNaN(num) && num > 0) {
                  fieldOnChange(num);
                  const cm = Math.round(num * 100);
                  onChange({ height: cm });
                }
              }}
              keyboardType="decimal-pad"
              returnKeyType="next"
              error={errors.height?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="weight"
          render={({ field: { onChange: fieldOnChange, value } }) => (
            <Input
              type="default"
              label="Peso (kg)"
              placeholder="Ex: 70"
              icon={<Scale size={20} color="#908F90" />}
              value={value?.toString() ?? ''}
              onChangeText={(text) => {
                const num = parseFloat(text);
                fieldOnChange(Number.isNaN(num) ? undefined : num);
                onChange({ weight: Number.isNaN(num) ? null : num });
              }}
              keyboardType="decimal-pad"
              returnKeyType="done"
              error={errors.weight?.message}
            />
          )}
        />
      </View>
    </View>
  );
}
