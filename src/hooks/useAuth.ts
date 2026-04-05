import { useQuery, useMutation } from "convex/react";

import { useAuthActions } from "@convex-dev/auth/react";

import { api } from "../../convex/_generated/api";

export function useUser() {
  const user = useQuery(api.auth.queries.current);

  return {
    user,
    isAuthenticated: !!user,
    isLoading: user === undefined,
  };
}

export function useCompleteOnboarding() {
  return useMutation(api.auth.mutations.completeOnboarding);
}

export function useUpdateProfile() {
  return useMutation(api.auth.mutations.updateProfile);
}

export function useSignOut() {
  const { signOut } = useAuthActions();
  return signOut;
}
