import { Stack } from "expo-router";

import { TabBar } from "@/components/ui/tab-bar";

export default function TabsLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: "transparent",
          },
        }}
      />
      <TabBar />
    </>
  );
}
