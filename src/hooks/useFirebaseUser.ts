import { onAuthStateChanged, type User } from '@firebase/auth';
import { useEffect, useState } from 'react';

import { auth } from '@/services/firebase';

export function useFirebaseUser() {
  const [user, setUser] = useState<User | null>(auth.currentUser);

  useEffect(() => {
    return onAuthStateChanged(auth, setUser);
  }, []);

  return user;
}
