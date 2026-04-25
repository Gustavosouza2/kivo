import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Mail, User } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { ScrollView, View } from 'react-native';
import { Input } from '@/components/ui/input/Input';
import { usePasswordStrength } from '@/hooks/usePasswordStrength';
import { OnboardingHeader } from '../components/OnboardingHeader';
import { PasswordRequirements } from '../components/PasswordRequirements';
import { PasswordStrengthBar } from '../components/PasswordStrengthBar';
import { type AccountFormData, accountSchema } from '../schemas/onboarding.schema';

type AccountStepProps = {
  data: {
    name: string;
    email: string;
    password: string;
  };
  onChange: (data: Partial<AccountStepProps['data']>) => void;
};

export function AccountStep({ data, onChange }: AccountStepProps) {
  const [showRequirements, setShowRequirements] = useState<boolean>(false);

  const {
    control,
    formState: { errors },
  } = useForm<AccountFormData>({
    resolver: zodResolver(accountSchema),
    reValidateMode: 'onChange',
    defaultValues: data,
    criteriaMode: 'all',
    mode: 'onChange',
  });

  const passwordValue = useWatch({ control, name: 'password' }) ?? '';
  const passwordStrength = usePasswordStrength(passwordValue);

  const handlePasswordFocus = useCallback(() => {
    setShowRequirements(true);
  }, []);

  const requirements = [
    {
      label: 'No mínimo 8 caracteres',
      isValid: passwordStrength.requirements.minLength,
    },
    {
      label: 'Uma letra maiúscula',
      isValid: passwordStrength.requirements.hasUppercase,
    },
    {
      label: 'Uma letra minúscula',
      isValid: passwordStrength.requirements.hasLowercase,
    },
    { label: 'Um número', isValid: passwordStrength.requirements.hasNumber },
    { label: 'Um símbolo', isValid: passwordStrength.requirements.hasSymbol },
  ];

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
    >
      <View className="flex-1">
        <OnboardingHeader
          title="Crie sua conta"
          subtitle="Precisamos de algumas informações para começar"
        />

        <View className="gap-4">
          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <Input
                value={field.value ?? ''}
                onChangeText={(text) => {
                  field.onChange(text);
                  onChange({ name: text });
                }}
                autoFocus
                label="Nome completo"
                error={errors.name?.message}
                placeholder="Digite seu nome"
                icon={<User size={20} color="#908F90" />}
              />
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field }) => (
              <Input
                type="email"
                label="Email"
                value={field.value ?? ''}
                onChangeText={(text) => {
                  field.onChange(text);
                  onChange({ email: text });
                }}
                autoCapitalize="none"
                placeholder="seu@email.com"
                keyboardType="email-address"
                error={errors.email?.message}
                icon={<Mail size={20} color="#908F90" />}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field }) => (
              <View>
                <Input
                  label="Senha"
                  type="password"
                  value={field.value ?? ''}
                  onChangeText={(text) => {
                    field.onChange(text);
                    onChange({ password: text });
                  }}
                  returnKeyType="done"
                  onFocus={handlePasswordFocus}
                  error={errors.password?.message}
                  placeholder="Crie uma senha segura"
                  icon={<Lock size={20} color="#908F90" />}
                />
                {(showRequirements || passwordValue.length > 0) && (
                  <>
                    <PasswordStrengthBar
                      score={passwordStrength.score}
                      label={passwordStrength.label}
                      color={passwordStrength.color}
                    />
                    <PasswordRequirements requirements={requirements} />
                  </>
                )}
              </View>
            )}
          />
        </View>
      </View>
    </ScrollView>
  );
}
