import {
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { ConvexProvider } from "convex/react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { LogBox, View } from "react-native";

import { AuthBootstrapper } from "@/components/auth/AuthBootstrapper";
import { AppErrorBoundary } from "@/components/common/AppErrorBoundary";
import { ToastProvider } from "@/components/ui/toast/ToastProvider";

import { convex } from "../services/convex";
import "../global.css";

if (__DEV__) {
  LogBox.ignoreAllLogs(true);
}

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
          <AuthBootstrapper />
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
