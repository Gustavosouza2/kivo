import type { ActivityBadge, ActivityStat } from '@/components/ui/activity-card';

import type { RunActivity, RunActivityCardModel } from '../types';

function formatDistance(distanceMeters = 0) {
  return (distanceMeters / 1000).toFixed(1);
}

function formatDuration(totalSeconds = 0) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function formatDateLabel(timestamp: number) {
  const date = new Date(timestamp);
  const today = new Date();

  if (date.toDateString() === today.toDateString()) {
    return 'Hoje';
  }

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
  }).format(date);
}

function getRunBadges(run: RunActivity): ActivityBadge[] {
  return [
    ...(run.achievementUnlocked === 'new_record'
      ? [
          {
            id: 'personal-best',
            label: 'Melhor marca',
            tone: 'warning' as const,
          },
        ]
      : []),
    ...(run.streakDays && run.streakDays > 1
      ? [
          {
            id: 'streak',
            label: `${run.streakDays} dias seguidos`,
            tone: 'success' as const,
          },
        ]
      : []),
  ];
}

function getRunStats(run: RunActivity): ActivityStat[] {
  const distanceMeters = run.distanceMeters ?? run.totalDistanceMeters ?? 0;
  const movingTimeSeconds = run.movingTimeSeconds ?? run.totalMovingTime ?? 0;
  const avgPaceSecPerKm = run.avgPaceSecPerKm ?? run.avgPace ?? 0;

  return [
    {
      id: 'distance',
      label: 'Distância',
      unit: 'km',
      value: formatDistance(distanceMeters),
    },
    {
      id: 'pace',
      label: 'Ritmo',
      unit: '/km',
      value: formatDuration(avgPaceSecPerKm),
    },
    {
      id: 'time',
      label: 'Tempo',
      value: formatDuration(movingTimeSeconds),
    },
  ];
}

export function toRunActivityCard(run: RunActivity): RunActivityCardModel {
  return {
    badges: getRunBadges(run),
    dateLabel: formatDateLabel(run.startedAt),
    id: run._id,
    stats: getRunStats(run),
    testID: `home-activity-card-${run._id}`,
    title: run.location ?? '',
    type: run.title ?? 'Corrida',
  };
}
