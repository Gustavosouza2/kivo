import { ConvexReactClient } from "convex/react";

export const convex = new ConvexReactClient(
  // biome-ignore lint/style/noNonNullAssertion: Env var is always defined at build time
  process.env.EXPO_PUBLIC_CONVEX_URL!,
);
