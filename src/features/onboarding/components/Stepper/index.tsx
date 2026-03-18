import { View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

type StepperProps = {
  steps: number;
  currentStep: number;
};

function Dot({
  index,
  active,
  currentStep,
}: {
  index: number;
  active: boolean;
  currentStep: number;
}) {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: withTiming(active ? 24 : 8, { duration: 250 }),
      opacity: withTiming(active ? 1 : 0.5, { duration: 250 }),
    };
  });

  return (
    <Animated.View
      style={animatedStyle}
      className={`h-2 rounded-full ${
        index === currentStep ? "w-6 bg-green-400" : "w-2 bg-zinc-500"
      }`}
    />
  );
}

export function Stepper({ steps, currentStep }: StepperProps) {
  const stepsArray = Array.from({ length: steps }, (_, i) => `step-${i}`);

  return (
    <View className="flex-row items-center gap-2">
      {stepsArray.map((id, index) => (
        <Dot
          key={id}
          index={index}
          currentStep={currentStep}
          active={index === currentStep}
        />
      ))}
    </View>
  );
}
