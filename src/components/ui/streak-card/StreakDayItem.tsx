import { Check } from 'lucide-react-native';
import { Text, View } from 'react-native';

import theme from '@/theme';

import {
  streakDayCircle,
  streakDayCircleStyles,
  streakDayColumn,
  streakDayLabel,
} from './styles';
import type { StreakDay, StreakIcon } from './types';

type StreakDayItemProps = {
  activeDayIcon: StreakIcon;
  day: StreakDay;
};

export function StreakDayItem({ day, activeDayIcon: ActiveDayIcon }: StreakDayItemProps) {
  return (
    <View className={streakDayColumn()}>
      <View
        className={streakDayCircle({ status: day.status })}
        style={day.status === 'completed' ? streakDayCircleStyles.completed : undefined}
      >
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
