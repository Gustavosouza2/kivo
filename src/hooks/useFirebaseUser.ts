import { onAuthStateChanged, type User } from "@firebase/auth";
import { useQuery } from "convex/react";
import { useEffect, useState } from "react";

import { auth } from "@/services/firebase";

import { api } from "../../convex/_generated/api";

export function useFirebaseUser() {
  const [user, setUser] = useState<User | null>(auth.currentUser);

  useEffect(() => {
    return onAuthStateChanged(auth, setUser);
  }, []);

  return user;
}

export function useCurrentUser() {
  const firebaseUser = useFirebaseUser();
  const convexUser = useQuery(
    api.users.getUserByFirebaseUid,
    firebaseUser?.uid ? { firebaseUid: firebaseUser.uid } : "skip",
  );

  return {
    firebaseUser,
    user: convexUser,
    isLoading: firebaseUser !== null && convexUser === undefined,
  };
}
