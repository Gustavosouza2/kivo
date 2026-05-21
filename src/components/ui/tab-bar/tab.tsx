import type { Home } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import type { tabBarTV } from './styles';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type TabProps = {
  label: string;
  focused: boolean;
  Icon: typeof Home;
  onPress: () => void;
  slots: Pick<
    ReturnType<typeof tabBarTV>,
    'tab' | 'activeItem' | 'bubble' | 'iconWrapper' | 'activeLabel' | 'label'
  >;
};

const SPRING = { damping: 14, stiffness: 300, mass: 0.6 } as const;

const COLOR = {
  active: '#3cc972',
  inactive: '#8B8A8B',
} as const;

export const Tab = ({ Icon, slots, focused, onPress, label: tabLabel }: TabProps) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => {
        scale.value = withSpring(0.88, SPRING);
      }}
      onPressOut={() => {
        scale.value = withSpring(1, SPRING);
      }}
      accessibilityLabel={tabLabel}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      style={animatedStyle}
      className={slots.tab()}
    >
      {focused ? (
        <View className={slots.activeItem()}>
          <View className={slots.bubble()}>
            <Icon size={23} color={COLOR.active} strokeWidth={2.4} />
            <Text className={slots.activeLabel()}>{tabLabel}</Text>
          </View>
        </View>
      ) : (
        <View className={slots.iconWrapper()}>
          <Icon size={22} color={COLOR.inactive} strokeWidth={1.8} />
          <Text className={slots.label()}>{tabLabel}</Text>
        </View>
      )}
    </AnimatedPressable>
  );
};
