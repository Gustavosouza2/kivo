import { View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { tv } from "tailwind-variants";

type StepperProps = {
  currentStep: number;
  className?: string;
  testID?: string;
  steps: number;
};

const stepperContainer = tv({
  base: "flex-row items-center justify-center gap-2",
});

const dotBase = tv({
  base: "rounded-full",
  variants: {
    active: {
      true: "bg-primary",
      false: "bg-gray-300",
    },
  },
});

function Dot({ active, index }: { active: boolean; index: number }) {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: withTiming(active ? 24 : 8, { duration: 300 }),
      height: withTiming(8, { duration: 300 }),
      opacity: withTiming(active ? 1 : 0.5, { duration: 300 }),
      transform: [
        { scale: withSpring(active ? 1 : 0.9, { damping: 8, stiffness: 100 }) },
      ],
    };
  }, [active]);

  return (
    <Animated.View
      style={animatedStyle}
      className={dotBase({ active })}
      testID={`stepper-dot-${index}`}
    />
  );
}

export function Stepper({ steps, currentStep, className, testID }: StepperProps) {
  const stepsArray = Array.from({ length: steps }, (_, i) => i);

  return (
    <View className={stepperContainer({ className })} testID={testID}>
      {stepsArray.map((index) => (
        <Dot
          key={`step-${index}`}
          active={index === currentStep}
          index={index}
        />
      ))}
    </View>
  );
}
