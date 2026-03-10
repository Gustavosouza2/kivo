import { DarkTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";

import "../global.css";
import { ConvexProvider } from "convex/react";
import { convex } from "../lib/client";

export default function RootLayout() {
  return (
    <ConvexProvider client={convex}>
      <ThemeProvider value={DarkTheme}>
        {/*<div className="bg-background">*/}
        <Stack />
        {/*</div>*/}
      </ThemeProvider>
    </ConvexProvider>
  );
}
