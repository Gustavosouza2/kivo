import { GlassView, isGlassEffectAPIAvailable } from 'expo-glass-effect';
import * as Haptics from 'expo-haptics';
import { router, usePathname } from 'expo-router';
import { Home, TrendingUp, User } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { useCallback } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tabBarTV } from './styles';
import { Tab } from './tab';

const TABS = [
  { key: 'home', label: 'Home', href: '/home', Icon: Home },
  { key: 'track', label: 'Treino', href: '/track', Icon: TrendingUp },
  { key: 'profile', label: 'Perfil', href: '/profile', Icon: User },
] as const;

const TAB_BAR_PULL_DOWN = 8;

type TabKey = (typeof TABS)[number]['key'];

const { wrapper, pill, tab, activeItem, bubble, iconWrapper, activeLabel, label } = tabBarTV();

function canUseGlassEffect() {
  if (Platform.OS !== 'ios') return false;

  try {
    return isGlassEffectAPIAvailable();
  } catch {
    return false;
  }
}

function impactLight() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

function TabBarSurface({ children }: { children: ReactNode }) {
  if (canUseGlassEffect()) {
    return (
      <GlassView
        colorScheme="dark"
        glassEffectStyle="regular"
        isInteractive
        style={styles.surface}
        tintColor="rgba(18, 18, 18, 0.34)"
      >
        {children}
      </GlassView>
    );
  }

  return (
    <View className={pill()} style={[styles.surface, styles.fallbackSurface]}>
      {children}
    </View>
  );
}

export function TabBar() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const active = TABS.find((item) => pathname.startsWith(item.href))?.key;

  const press = useCallback(
    (key: TabKey, href: (typeof TABS)[number]['href']) => {
      if (key === active) return;
      impactLight();
      router.replace(href);
    },
    [active],
  );

  return (
    <View
      className={wrapper()}
      style={{
        paddingBottom: Math.max((insets.bottom || 12) - TAB_BAR_PULL_DOWN, 8),
        backgroundColor: 'transparent',
      }}
    >
      <TabBarSurface>
        {TABS.map(({ key, label: tabLabel, href, Icon }) => (
          <Tab
            key={key}
            Icon={Icon}
            label={tabLabel}
            focused={active === key}
            onPress={() => press(key, href)}
            slots={{ tab, activeItem, bubble, iconWrapper, activeLabel, label }}
          />
        ))}
      </TabBarSurface>
    </View>
  );
}

const styles = StyleSheet.create({
  surface: {
    alignItems: 'center',
    borderRadius: 999,
    flexDirection: 'row',
    height: 72,
    overflow: 'hidden',
    paddingHorizontal: 10,
    width: '90%',
  },
  fallbackSurface: {
    backgroundColor: 'rgba(20, 20, 20, 0.78)',
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: StyleSheet.hairlineWidth,
    elevation: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.36,
    shadowRadius: 28,
  },
});
