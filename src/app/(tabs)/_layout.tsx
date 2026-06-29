import { Tabs } from 'expo-router';

import { TabBar } from '@/components/ui/tab-bar';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={() => <TabBar />}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="track" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
