import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBSDVbtADuCgCDQ-dCFm5kZbQraB5Na7OI",
  authDomain: "kivo-8fd4f.firebaseapp.com",
  projectId: "kivo-8fd4f",
  storageBucket: "kivo-8fd4f.firebasestorage.app",
  messagingSenderId: "676141268661",
  appId: "1:676141268661:web:368a3b4136d94ca02a48fc",
  measurementId: "G-JT2WDEQQN9",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
