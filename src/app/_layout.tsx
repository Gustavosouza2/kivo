import { ConvexProvider } from "convex/react";
import { StatusBar } from "expo-status-bar";
import {
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { Stack } from "expo-router";
import { View } from "react-native";

import { AppErrorBoundary } from "@/components/common/AppErrorBoundary";
import { ToastProvider } from "@/components/ui/toast/ToastProvider";

import { convex } from "../services/convex";
import "../global.css";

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
    <ConvexProvider client={convex}>
      <AppErrorBoundary>
        <ToastProvider>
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
        </ToastProvider>
      </AppErrorBoundary>
    </ConvexProvider>
  );
}
