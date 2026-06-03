import { createUserWithEmailAndPassword, type UserCredential } from '@firebase/auth';
import { useConvex } from 'convex/react';
import { useRouter } from 'expo-router';
import { setItemAsync } from 'expo-secure-store';
import { useTransition } from 'react';

import { useToast } from '@/components/ui/toast/useToast';
import { mapFirebaseAuthError } from '@/services/errors/mapFirebaseAuthError';
import { auth } from '@/services/firebase';
import type { OnboardingFormData } from '@/types/onboarding';

import { api } from '../../../../convex/_generated/api';
import { parseRequiredNumber } from '../utils/parseOnboardingNumber';

type UseCompleteOnboardingParams = {
  data: OnboardingFormData;
  reset: () => void;
};

export function useCompleteOnboarding({ data, reset }: UseCompleteOnboardingParams) {
  const [isPending, startTransition] = useTransition();
  const { showToast } = useToast();
  const router = useRouter();
  const convex = useConvex();

  function completeOnboarding() {
    if (isPending) return;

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
          age: parseRequiredNumber(data.age, 'age'),
          heightCm: parseRequiredNumber(data.heightCm, 'heightCm'),
          weightKg: parseRequiredNumber(data.weightKg, 'weightKg'),
          daysPerWeek: parseRequiredNumber(data.daysPerWeek, 'daysPerWeek'),
          goalDistanceKm: parseRequiredNumber(data.goalDistanceKm, 'goalDistanceKm'),
        });

        showToast({
          type: 'success',
          placement: 'top',
          testID: 'onboarding-success-toast',
          message: 'Conta criada com sucesso',
          description: 'Agora você pode começar seus treinos.',
        });

        router.replace('/');
        reset();
      } catch (error) {
        const handledError = mapFirebaseAuthError(error);

        showToast({
          type: 'error',
          placement: 'top',
          testID: 'onboarding-error-toast',
          message: 'Falha ao criar conta',
          description: handledError.message,
        });
      }
    });
  }

  return {
    completeOnboarding,
    isPending,
  };
}
