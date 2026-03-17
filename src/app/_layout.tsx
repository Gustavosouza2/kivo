import { ConvexProvider } from "convex/react";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";

import { convex } from "../lib/client";
import "../global.css";
import { View } from "react-native";

export default function RootLayout() {
  return (
    <ConvexProvider client={convex}>
      <StatusBar animated={true} style="light" />

      <View className="flex-1 bg-background">
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "flip",
            contentStyle: { backgroundColor: "transparent" },
          }}
        />
      </View>
    </ConvexProvider>
  );
}
