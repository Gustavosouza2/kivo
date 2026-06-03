import type { ComponentType } from 'react';

export type IconProps = {
  strokeWidth?: number;
  color?: string;
  size?: number;
};

export type StreakDayStatus = 'completed' | 'active' | 'pending';

export type StreakDayId =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export type StreakDay = {
  status: StreakDayStatus;
  label: string;
  id?: StreakDayId;
};

export type StreakIcon = ComponentType<IconProps>;
