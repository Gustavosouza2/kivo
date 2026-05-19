import type { Home } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import type { tabBarTV } from "./styles";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type TabProps = {
  label: string;
  focused: boolean;
  Icon: typeof Home;
  onPress: () => void;
  slots: Pick<
    ReturnType<typeof tabBarTV>,
    "tab" | "glow" | "bubble" | "iconWrapper" | "label"
  >;
};

const SPRING = { damping: 14, stiffness: 300, mass: 0.6 } as const;

const COLOR = {
  active: "#3cc972",
  onGreen: "#1f1d1e",
  inactive: "#8B8A8B",
} as const;

export const Tab = ({
  Icon,
  slots,
  focused,
  onPress,
  label: tabLabel,
}: TabProps) => {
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
      style={animatedStyle}
      className={slots.tab()}
    >
      {focused && <View className={slots.glow()} />}

      {focused ? (
        <View className={slots.bubble()}>
          <Icon size={24} color={COLOR.onGreen} strokeWidth={2.5} />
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
