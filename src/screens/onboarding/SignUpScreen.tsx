import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { createUserWithEmailAndPassword, type UserCredential } from 'firebase/auth';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCallback, useMemo, useTransition } from 'react';
import { setItemAsync } from 'expo-secure-store';
import { ArrowLeft } from 'lucide-react-native';
import { useConvex } from 'convex/react';
import { useRouter } from 'expo-router';

import { mapFirebaseAuthError } from '@/services/errors/mapFirebaseAuthError';
import { useOnboardingStore } from '@/store/onboarding.store';
import { useToast } from '@/components/ui/toast/useToast';
import { Stepper } from '@/components/ui/stepper/Stepper';
import { Button } from '@/components/ui/button/Button';
import { auth } from '@/services/firebase';

import { accountSchema, bodyMetricsSchema, goalsSchema } from './schemas/onboarding.schema';
import { BodyMetricsStep } from './steps/BodyMetricsStep';
import { api } from '../../../convex/_generated/api';
import { AccountStep } from './steps/AccountStep';
import { GoalsStep } from './steps/GoalsStep';

const STEPS = ['account', 'bodyMetrics', 'goals'] as const;

export function SignUpScreen() {
  const router = useRouter();
  const { showToast } = useToast();

  const { 
    data,
    reset,
    nextStep,
    updateData,
    currentStep,
    previousStep
  } = useOnboardingStore();

  const [isPending, startTransition] = useTransition();

  const currentStepIndex = STEPS.indexOf(currentStep);
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === STEPS.length - 1;

  const isCurrentStepValid = useMemo(() => {
    switch (currentStep) {
      case 'account':
        return accountSchema.safeParse({
          name: data.name,
          email: data.email,
          password: data.password,
        }).success;
      case 'bodyMetrics':
        return bodyMetricsSchema.safeParse({
          age: data.age,
          heightCm: data.heightCm,
          weightKg: data.weightKg,
        }).success;
      case 'goals':
        return goalsSchema.safeParse({
          goalDistanceKm: data.goalDistanceKm,
          daysPerWeek: data.daysPerWeek,
        }).success;
      default:
        return false;
    }
  }, [currentStep, data]);

  const convex = useConvex();

  const handleExit = useCallback(() => {
    reset();
    router.back();
  }, [reset, router]);

  const handleBack = useCallback(() => {
    if (isFirstStep) {
      handleExit();
      return;
    }
    previousStep();
  }, [handleExit, isFirstStep, previousStep]);

  const handleNext = useCallback(() => {
    if (!isCurrentStepValid) return;

    if (!isLastStep) {
      nextStep();
      return;
    }

    startTransition(async () => {
      try {
        const credential: UserCredential = await createUserWithEmailAndPassword(
          auth,
          data.email,
          data.password,
        );

        const idToken = await credential.user.getIdToken();
        await setItemAsync('firebaseIdToken', idToken);
        convex.setAuth(async () => idToken);

        const uid = credential.user.uid;

        await convex.mutation(api.users.createUser, {
          email: data.email,
          name: data.name,
          firebaseUid: uid,
        });

        await convex.mutation(api.userProfiles.create, {
          firebaseUid: uid,
          age: data.age ?? 0,
          heightCm: data.heightCm ?? 0,
          weightKg: data.weightKg ?? 0,
          daysPerWeek: data.daysPerWeek ?? 0,
          goalDistanceKm: data.goalDistanceKm ?? 0,
        });

        showToast({
          type: 'success',
          message: 'Conta criada com sucesso',
          description: 'Agora voce pode comecar seus treinos.',
          placement: 'bottom',
        });

        reset();
        router.replace('/');
      } catch (error) {
        const handledError = mapFirebaseAuthError(error);

        showToast({
          type: 'error',
          message: 'Falha ao criar conta',
          description: handledError.message,
          placement: 'bottom',
        });
      }
    });
  }, [convex, data, isCurrentStepValid, isLastStep, nextStep, reset, router, showToast]);

  const handleDataChange = useCallback(
    (partial: Partial<typeof data>) => updateData(partial),
    [updateData],
  );
  console.log(data);

  const renderStep: Record<string, React.JSX.Element> = useMemo(
    () => ({
      account: (
        <AccountStep
          data={{ name: data.name, email: data.email, password: data.password }}
          onChange={handleDataChange}
        />
      ),
      bodyMetrics: (
        <BodyMetricsStep
          data={{
            heightCm: data.heightCm,
            weightKg: data.weightKg,
            age: data.age,
          }}
          onChange={handleDataChange}
        />
      ),
      goals: (
        <GoalsStep
          data={{
            goalDistanceKm: data.goalDistanceKm,
            daysPerWeek: data.daysPerWeek,
          }}
          onChange={handleDataChange}
        />
      ),
    }),
    [data, handleDataChange],
  );

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View className="flex-1 px-6 py-4">
          <View className="flex-row items-center mb-6">
            <Pressable onPress={handleBack} className="w-10 h-10 items-center justify-center">
              <ArrowLeft size={24} color="#FFF" />
            </Pressable>

            <View className="flex-1 items-center mr-10">
              <Stepper currentStep={currentStepIndex} steps={STEPS.length} />
            </View>
          </View>

          <View className="flex-1">
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ flexGrow: 1 }}
            >
              <View className="flex-1">
                {renderStep[currentStep]}

                <View style={{ marginTop: 'auto', paddingTop: 24 }}>
                  <Button
                    variant="primary"
                    onPress={handleNext}
                    isLoading={isPending}
                    disabled={!isCurrentStepValid || isPending}
                    title={isLastStep ? 'Criar conta' : 'Continuar'}
                  />
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
