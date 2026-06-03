import { Flame, Footprints } from 'lucide-react-native';
import { Text, View, type ViewProps } from 'react-native';

import theme from '@/theme';

import { Card, CardContent } from '../card';
import { ProgressRing } from './ProgressRing';
import { StreakDayItem } from './StreakDayItem';
import {
  streakCard,
  streakContent,
  streakDays,
  streakDescription,
  streakGlow,
  streakHeader,
  streakTitle,
  streakTitleRow,
} from './styles';
import type { StreakDay, StreakIcon } from './types';

type StreakCardProps = ViewProps & {
  activeDayIcon?: StreakIcon;
  icon?: StreakIcon;
  description: string;
  currentValue: number;
  days: StreakDay[];
  maxValue: number;
  testID?: string;
  title: string;
};

export function StreakCard({
  description,
  activeDayIcon = Footprints,
  days,
  icon: Icon = Flame,
  title,
  currentValue,
  className = '',
  maxValue,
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
