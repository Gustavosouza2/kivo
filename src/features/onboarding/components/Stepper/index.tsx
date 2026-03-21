import { View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import theme from "@/theme";

type StepperProps = {
  steps: number;
  currentStep: number;
};

function Dot({ active }: { active: boolean }) {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: withTiming(active ? 20 : 8, { duration: 600 }),
      height: withTiming(active ? 7 : 8, { duration: 600 }),
      opacity: withTiming(active ? 1 : 0.3, { duration: 600 }),
      transform: [
        { scale: withSpring(active ? 1.5 : 1, { damping: 8, stiffness: 100 }) },
      ],
    };
  }, [active]);

  return (
    <Animated.View
      style={[
        animatedStyle,
        {
          backgroundColor: active ? theme.primary : theme.iconPrimary,
          borderRadius: 999,
        },
      ]}
    />
  );
}

export function Stepper({ steps, currentStep }: StepperProps) {
  const stepsArray = Array.from({ length: steps }, (_, i) => `step-${i}`);

  return (
    <View className="flex-row items-center gap-3">
      {stepsArray.map((id, index) => (
        <Dot key={id} active={index === currentStep} />
      ))}
    </View>
  );
}
