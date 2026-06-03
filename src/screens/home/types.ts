import type { ActivityBadge, ActivityStat } from '@/components/ui/activity-card';

export type RunActivity = {
  totalDistanceMeters?: number;
  achievementUnlocked?: string;
  movingTimeSeconds?: number;
  totalMovingTime?: number;
  avgPaceSecPerKm?: number;
  distanceMeters?: number;
  streakDays?: number;
  location?: string;
  startedAt: number;
  avgPace?: number;
  status: string;
  title?: string;
  _id: string;
};

export type RunActivityCardModel = {
  badges: ActivityBadge[];
  stats: ActivityStat[];
  dateLabel: string;
  testID: string;
  title: string;
  type: string;
  id: string;
};
