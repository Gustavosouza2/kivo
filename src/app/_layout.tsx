import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";

import { convex } from "../lib/client";
import convexStorage from "@/lib/convexStorage";
import "../global.css";
import { View } from "react-native";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) {
    return <View className="flex-1 bg-background " />;
  }

  return (
    <ConvexAuthProvider client={convex} storage={convexStorage}>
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
    </ConvexAuthProvider>
  );
}
