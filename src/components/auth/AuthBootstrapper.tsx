import { onIdTokenChanged } from '@firebase/auth';
import { deleteItemAsync, setItemAsync } from 'expo-secure-store';
import { useEffect } from 'react';

import { convex } from '@/services/convex';
import { auth } from '@/services/firebase';

export function AuthBootstrapper() {
  useEffect(() => {
    return onIdTokenChanged(auth, async (user) => {
      if (!user) {
        convex.clearAuth();
        await deleteItemAsync('firebaseIdToken');
        return;
      }

      convex.setAuth(async () => user.getIdToken());
      await setItemAsync('firebaseIdToken', await user.getIdToken());
    });
  }, []);

  return null;
}
