import { type Auth, getAuth, getReactNativePersistence, initializeAuth } from '@firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: 'AIzaSyBSDVbtADuCgCDQ-dCFm5kZbQraB5Na7OI',
  authDomain: 'kivo-8fd4f.firebaseapp.com',
  projectId: 'kivo-8fd4f',
  storageBucket: 'kivo-8fd4f.firebasestorage.app',
  messagingSenderId: '676141268661',
  appId: '1:676141268661:web:368a3b4136d94ca02a48fc',
  measurementId: 'G-JT2WDEQQN9',
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

function createAuth(): Auth {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    return getAuth(app);
  }
}

export const auth = createAuth();
