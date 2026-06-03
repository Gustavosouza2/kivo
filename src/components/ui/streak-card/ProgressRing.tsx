import { Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import theme from '@/theme';

import { streakProgressText, streakProgressWrapper } from './styles';

const RING_SIZE = 68;
const RING_STROKE_WIDTH = 5;
const RING_RADIUS = (RING_SIZE - RING_STROKE_WIDTH) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

type ProgressRingProps = {
  currentValue: number;
  maxValue: number;
};

export function ProgressRing({ currentValue, maxValue }: ProgressRingProps) {
  const progress = maxValue > 0 ? Math.min(Math.max(currentValue / maxValue, 0), 1) : 0;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <View className={streakProgressWrapper()}>
      <Svg width={RING_SIZE} height={RING_SIZE} viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}>
        <Circle
          r={RING_RADIUS}
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          opacity={0.48}
          fill="transparent"
          strokeWidth={RING_STROKE_WIDTH}
          stroke={theme.borderSecondary}
        />
        <Circle
          r={RING_RADIUS}
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          fill="transparent"
          strokeLinecap="round"
          stroke={theme.primary}
          strokeWidth={RING_STROKE_WIDTH}
          strokeDashoffset={strokeDashoffset}
          strokeDasharray={`${RING_CIRCUMFERENCE} ${RING_CIRCUMFERENCE}`}
        />
      </Svg>

      <Text className={streakProgressText()}>
        {currentValue}/{maxValue}
      </Text>
    </View>
  );
}
