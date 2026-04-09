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
import { ConvexReactClient } from "convex/react";
import { getItemAsync } from "expo-secure-store";

/**
 * URL of the Convex deployment. Must be defined as an environment variable
 * (e.g. in `.env`) so it can be accessed at build time.
 * The Expo convention is `EXPO_PUBLIC_…` for variables that are safe to expose
 * to the client bundle.
 */
const CONVEX_URL = process.env.EXPO_PUBLIC_CONVEX_URL ?? "";

/**
 * Singleton Convex client used throughout the app.
 * It is created once and reused – this is the recommended pattern for
 * `convex/react`.
 */
export const convex = new ConvexReactClient(CONVEX_URL);

/**
 * Loads the Firebase ID token (stored by the auth flow) from SecureStore and
 * registers it with the Convex client. After this call all queries / mutations
 * made through `convex` will include the `Authorization: Bearer <token>`
 * header, allowing the server‑side `auth` helpers (`auth.getUserIdentity()`,
 * `auth.getUserId()`, etc.) to work.
 *
 * Call this function after a user signs in (e.g. in your root layout or right
 * after the sign‑up flow). If the token does not exist the client stays
 * unauthenticated – Convex will reject protected calls.
 */
export async function loadConvexAuth(): Promise<void> {
  try {
    const token = await getItemAsync("firebaseIdToken");
    if (token) {
      convex.setAuth(async () => token);
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn("Failed to load Convex auth token:", error);
  }
}
