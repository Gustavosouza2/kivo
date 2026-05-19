import { CircleAlert, CircleCheck, Info, X } from "lucide-react-native";
import type { ComponentType } from "react";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import {
  toastContainer,
  toastDescription,
  toastIconWrapper,
  toastMessage,
} from "./styles";
import type { ToastProps, ToastType } from "./types";

const iconByType: Record<
  ToastType,
  ComponentType<{ size?: number; color?: string }>
> = {
  success: CircleCheck,
  error: CircleAlert,
  info: Info,
};

export function Toast({
  type,
  message,
  description,
  visible,
  placement = "top",
  testID,
  onRequestClose,
  onHidden,
}: ToastProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(
      visible ? 1 : 0,
      {
        duration: 260,
        easing: Easing.out(Easing.cubic),
      },
      (finished) => {
        if (finished && !visible && onHidden) {
          runOnJS(onHidden)();
        }
      },
    );
  }, [onHidden, progress, visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [
      {
        translateY:
          placement === "bottom"
            ? (1 - progress.value) * 18
            : (1 - progress.value) * -18,
      },
      {
        scale: 0.98 + progress.value * 0.02,
      },
    ],
  }));

  const Icon = iconByType[type];

  return (
    <Animated.View
      style={animatedStyle}
      className="w-full max-w-[420px] self-center"
      testID={testID}
    >
      <View className={toastContainer({ type })}>
        <View className={toastIconWrapper({ type })}>
          <Icon size={14} color="#F3F4F6" />
        </View>

        <View className="flex-1">
          <Text className={toastMessage()}>{message}</Text>
          {!!description && (
            <Text className={toastDescription()}>{description}</Text>
          )}
        </View>

        {onRequestClose && (
          <Pressable onPress={onRequestClose} hitSlop={8} className="pt-0.5">
            <X size={15} color="#E5E7EB" />
          </Pressable>
        )}
      </View>
    </Animated.View>
  );
}
