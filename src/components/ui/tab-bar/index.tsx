import * as Haptics from "expo-haptics";
import { router, usePathname } from "expo-router";
import { Home, TrendingUp, User } from "lucide-react-native";
import { useCallback } from "react";
import { View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tabBarTV } from "./styles";
import { Tab } from "./tab";

const TABS = [
  { key: "home", label: "Home", href: "/home", Icon: Home },
  { key: "track", label: "Track", href: "/track", Icon: TrendingUp },
  { key: "profile", label: "Profile", href: "/profile", Icon: User },
] as const;

type TabKey = (typeof TABS)[number]["key"];

const { wrapper, pill, tab, glow, bubble, iconWrapper, label } = tabBarTV();

export function TabBar() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const active = TABS.find((item) => pathname.startsWith(item.href))?.key;

  const press = useCallback(
    async (key: TabKey, href: (typeof TABS)[number]["href"]) => {
      if (key === active) return;
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      router.replace(href);
    },
    [active],
  );

  return (
    <View className={wrapper()} style={{ paddingBottom: insets.bottom || 12 }}>
      <View className={pill()}>
        {TABS.map(({ key, label: tabLabel, href, Icon }) => (
          <Tab
            key={key}
            Icon={Icon}
            label={tabLabel}
            focused={active === key}
            onPress={() => press(key, href)}
            slots={{ tab, glow, bubble, iconWrapper, label }}
          />
        ))}
      </View>
    </View>
  );
}
