import * as Haptics from 'expo-haptics';
import { Flag } from 'lucide-react-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { themeColors } from '@/theme';

import { holdToFinishButtonStyles } from './styles';

const HOLD_DURATION_MS = 1500;
const FINISH_DELAY_MS = 560;
const RING_SIZE = 62;
const RING_STROKE = 4;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const BURST_PARTICLES = Array.from({ length: 10 }, (_, index) => index);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const styles = holdToFinishButtonStyles();

type HoldToFinishButtonProps = {
  disabled?: boolean;
  onFinish?: () => void;
};

type FinishBurstParticleProps = {
  burstKey: number;
  index: number;
};

function FinishBurstParticle({ burstKey, index }: FinishBurstParticleProps) {
  const progress = useSharedValue(0);
  const angle = (Math.PI * 2 * index) / BURST_PARTICLES.length - Math.PI / 2;
  const distance = 30 + (index % 3) * 7;

  useEffect(() => {
    if (burstKey === 0) return;

    progress.value = 0;
    progress.value = withDelay(
      index * 14,
      withTiming(1, {
        duration: 430,
        easing: Easing.out(Easing.cubic),
      }),
    );
  }, [burstKey, index, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value < 1 ? 1 - progress.value : 0,
    transform: [
      { translateX: Math.cos(angle) * distance * progress.value },
      { translateY: Math.sin(angle) * distance * progress.value },
      { scale: 0.65 + progress.value * 0.75 },
    ],
  }));

  return <Animated.View className={styles.burstParticle()} style={animatedStyle} />;
}

export function HoldToFinishButton({ disabled = false, onFinish }: HoldToFinishButtonProps) {
  const progress = useSharedValue(0);
  const completedRef = useRef(false);
  const wasDisabledRef = useRef(disabled);
  const finishTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isHolding, setIsHolding] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(
    () => () => {
      if (finishTimeoutRef.current) {
        clearTimeout(finishTimeoutRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    if (wasDisabledRef.current && !disabled) {
      completedRef.current = false;
      progress.value = withTiming(0, { duration: 180 });
    }

    wasDisabledRef.current = disabled;
  }, [disabled, progress]);

  const complete = useCallback(() => {
    if (completedRef.current) return;

    completedRef.current = true;
    setIsHolding(false);
    setBurstKey((value) => value + 1);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});

    finishTimeoutRef.current = setTimeout(() => {
      onFinish?.();
    }, FINISH_DELAY_MS);
  }, [onFinish]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: RING_CIRCUMFERENCE * (1 - progress.value),
  }));

  const startHolding = () => {
    if (disabled || completedRef.current) return;

    setIsHolding(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    cancelAnimation(progress);
    progress.value = withTiming(1, { duration: HOLD_DURATION_MS }, (finished) => {
      if (finished) runOnJS(complete)();
    });
  };

  const cancelHolding = () => {
    if (completedRef.current) return;

    setIsHolding(false);
    cancelAnimation(progress);
    progress.value = withTiming(0, { duration: 180 });
  };

  return (
    <View className={styles.container()}>
      <View className={styles.buttonFrame()}>
        {BURST_PARTICLES.map((particle) => (
          <FinishBurstParticle burstKey={burstKey} index={particle} key={particle} />
        ))}

        <Pressable
          accessibilityHint="Mantenha pressionado até o anel completar"
          accessibilityLabel="Finalizar corrida"
          accessibilityRole="button"
          className={styles.button()}
          disabled={disabled}
          onPressIn={startHolding}
          onPressOut={cancelHolding}
          style={({ pressed }) => ({ opacity: pressed || disabled ? 0.7 : 1 })}
          testID="track-stop-button"
        >
          <Flag fill={themeColors.primary} size={28} color={themeColors.primary} />
        </Pressable>

        <View className={styles.progressRing()} pointerEvents="none">
          <Svg height={RING_SIZE} viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`} width={RING_SIZE}>
            <Circle
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              fill="none"
              r={RING_RADIUS}
              stroke={themeColors.cardForeground}
              strokeWidth={RING_STROKE}
            />
            <AnimatedCircle
              animatedProps={animatedProps}
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              fill="none"
              origin={`${RING_SIZE / 2}, ${RING_SIZE / 2}`}
              r={RING_RADIUS}
              rotation="-90"
              stroke={themeColors.primary}
              strokeDasharray={`${RING_CIRCUMFERENCE} ${RING_CIRCUMFERENCE}`}
              strokeLinecap="round"
              strokeWidth={RING_STROKE}
            />
          </Svg>
        </View>
      </View>
      <Text className={styles.label()}>{isHolding ? 'SEGURE' : 'FINALIZAR'}</Text>
    </View>
  );
}
