import { ConvexProvider } from "convex/react";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";
import { View } from "react-native";
import { useEffect } from "react";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";

import { convex, loadConvexAuth } from "../services/convexService";
import "../global.css";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
    Inter_600SemiBold,
  });

  // Load Convex auth token on app startup
  useEffect(() => {
    loadConvexAuth();
  }, []);

  if (!fontsLoaded) {
    return <View className="flex-1 bg-background " />;
  }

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
