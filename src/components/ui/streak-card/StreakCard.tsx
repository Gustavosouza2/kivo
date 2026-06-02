import { Check, Flame, Footprints } from 'lucide-react-native';
import type { ComponentType } from 'react';
import { StyleSheet, Text, View, type ViewProps } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import theme from '@/theme';

import { Card, CardContent } from '../card';
import {
  streakCard,
  streakContent,
  streakDayColumn,
  streakDayLabel,
  streakDays,
  streakDescription,
  streakGlow,
  streakHeader,
  streakProgressText,
  streakProgressWrapper,
  streakTitle,
  streakTitleRow,
} from './styles';

type IconProps = {
  strokeWidth?: number;
  color?: string;
  size?: number;
};

type StreakDayStatus = 'completed' | 'active' | 'pending';

export type StreakDay = {
  status: StreakDayStatus;
  label: string;
  id?: string;
};

type StreakCardProps = ViewProps & {
  activeDayIcon?: ComponentType<IconProps>;
  icon?: ComponentType<IconProps>;
  description?: string;
  currentValue?: number;
  days?: StreakDay[];
  maxValue?: number;
  testID?: string;
  title?: string;
};

const defaultDays: StreakDay[] = [
  { id: 'monday', label: 'M', status: 'completed' },
  { id: 'tuesday', label: 'T', status: 'completed' },
  { id: 'wednesday', label: 'W', status: 'completed' },
  { id: 'thursday', label: 'T', status: 'active' },
  { id: 'friday', label: 'F', status: 'pending' },
  { id: 'saturday', label: 'S', status: 'pending' },
  { id: 'sunday', label: 'S', status: 'pending' },
];

const dayCircleStyles = StyleSheet.create({
  base: {
    alignItems: 'center',
    borderRadius: 22,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  completed: {
    backgroundColor: theme.primary,
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
  },
  active: {
    backgroundColor: theme.cardBackground,
    borderColor: theme.primary,
    borderWidth: 2,
  },
  pending: {
    backgroundColor: 'rgba(62, 60, 61, 0.6)',
  },
});

function getDayCircleStyle(status: StreakDayStatus) {
  return [
    dayCircleStyles.base,
    status === 'completed' && dayCircleStyles.completed,
    status === 'active' && dayCircleStyles.active,
    status === 'pending' && dayCircleStyles.pending,
  ];
}

function ProgressRing({ currentValue, maxValue }: { currentValue: number; maxValue: number }) {
  const size = 68;
  const strokeWidth = 5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = Math.min(Math.max(currentValue / maxValue, 0), 1);
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <View className={streakProgressWrapper()}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          r={radius}
          cx={size / 2}
          cy={size / 2}
          opacity={0.48}
          fill="transparent"
          strokeWidth={strokeWidth}
          stroke={theme.borderSecondary}
        />
        <Circle
          r={radius}
          cx={size / 2}
          cy={size / 2}
          fill="transparent"
          strokeLinecap="round"
          stroke={theme.primary}
          strokeWidth={strokeWidth}
          strokeDashoffset={strokeDashoffset}
          strokeDasharray={`${circumference} ${circumference}`}
        />
      </Svg>

      <Text className={streakProgressText()}>
        {currentValue}/{maxValue}
      </Text>
    </View>
  );
}

function StreakDayItem({
  day,
  activeDayIcon: ActiveDayIcon,
}: {
  day: StreakDay;
  activeDayIcon: ComponentType<IconProps>;
}) {
  return (
    <View className={streakDayColumn()}>
      <View style={getDayCircleStyle(day.status)}>
        {day.status === 'completed' && (
          <Check size={20} color={theme.textButton} strokeWidth={2.5} />
        )}
        {day.status === 'active' && (
          <ActiveDayIcon size={21} color={theme.primary} strokeWidth={2.4} />
        )}
      </View>

      <Text className={streakDayLabel({ active: day.status === 'active' })}>{day.label}</Text>
    </View>
  );
}

export function StreakCard({
  description = 'Você está em uma boa sequência. Continue assim.',
  activeDayIcon = Footprints,
  days = defaultDays,
  icon: Icon = Flame,
  title = '5 semanas',
  currentValue = 2,
  className = '',
  maxValue = 5,
  testID,
  ...props
}: StreakCardProps) {
  return (
    <Card variant="success" className={streakCard({ className })} testID={testID} {...props}>
      <CardContent spacing="none" className={streakContent()}>
        <View pointerEvents="none" className={streakGlow()} />

        <View className={streakHeader()}>
          <View className="flex-1">
            <View className={streakTitleRow()}>
              <Icon size={23} color={theme.primary} strokeWidth={2.2} />
              <Text className={streakTitle()}>{title}</Text>
            </View>

            <Text className={streakDescription()}>{description}</Text>
          </View>

          <ProgressRing currentValue={currentValue} maxValue={maxValue} />
        </View>

        <View className={streakDays()}>
          {days.map((day) => (
            <StreakDayItem
              key={day.id ?? `${day.label}-${day.status}`}
              day={day}
              activeDayIcon={activeDayIcon}
            />
          ))}
        </View>
      </CardContent>
    </Card>
  );
}
