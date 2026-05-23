import { onAuthStateChanged, type User } from '@firebase/auth';
import { type Href, Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { auth } from '@/services/firebase';
import { hasSeenFeatureIntro, markFeatureIntroSeen } from '@/services/session';

export default function Index() {
  const [target, setTarget] = useState<Href | null>(null);

  // Update target based on auth state
  useEffect(() => {
    let mounted = true;

    const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
      try {
        const seenIntro = await hasSeenFeatureIntro();

        if (!mounted) return;

        if (user) {
          if (!seenIntro) {
            await markFeatureIntroSeen();
          }
          setTarget('/home');
          return;
        }

        if (!seenIntro) {
          setTarget('/(public)/feature-intro');
          return;
        }

        setTarget('/login');
      } catch {
        if (!mounted) return;

        setTarget(user ? '/home' : '/login');
      }
    });

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  if (!target) {
    return <View className="flex-1 bg-background" />;
  }

  return <Redirect href={target} />;
}
