import { useQuery } from 'convex/react';
import { useMemo } from 'react';

import type { StreakDay } from '@/components/ui/streak-card';
import { useFirebaseUser } from '@/hooks/useFirebaseUser';

import { api } from '../../../../convex/_generated/api';
import { buildStreakDays, getCurrentWeekRange, MAX_WEEKLY_DAYS } from './streakCardModel';

const DEFAULT_WEEKLY_TARGET = MAX_WEEKLY_DAYS;

export type StreakCardModel = {
  currentValue: number;
  description: string;
  isLoading: boolean;
  days: StreakDay[];
  maxValue: number;
  title: string;
};

function getStreakCopy(completedDaysCount: number) {
  if (completedDaysCount === 0) {
    return {
      title: 'Semana atual',
      description: 'Complete uma corrida para iniciar sua sequência.',
    };
  }

  if (completedDaysCount === 1) {
    return {
      title: '1 dia ativo',
      description: 'Você completou 1 dia de corrida nesta semana.',
    };
  }

  return {
    title: `${completedDaysCount} dias ativos`,
    description: `Você completou ${completedDaysCount} dias de corrida nesta semana.`,
  };
}

function getWeeklyTarget(daysPerWeek?: number | null) {
  if (typeof daysPerWeek !== 'number' || !Number.isFinite(daysPerWeek)) {
    return DEFAULT_WEEKLY_TARGET;
  }

  return Math.min(Math.max(Math.trunc(daysPerWeek), 1), MAX_WEEKLY_DAYS);
}

export function useStreakCard(): StreakCardModel {
  const firebaseUser = useFirebaseUser();
  const weekSnapshot = useMemo(() => {
    const now = Date.now();
    const today = new Date(now);
    const { weekStart, weekEnd } = getCurrentWeekRange(today);

    return {
      now,
      today,
      weekEnd: weekEnd.getTime(),
      weekStart: weekStart.getTime(),
    };
  }, []);

  const profile = useQuery(
    api.userProfiles.getByFirebaseUid,
    firebaseUser?.uid ? { firebaseUid: firebaseUser.uid } : 'skip',
  );

  const weeklyRuns = useQuery(
    api.runs.listCompletedInWeekByFirebaseUid,
    firebaseUser?.uid
      ? {
          firebaseUid: firebaseUser.uid,
          now: weekSnapshot.now,
          weekEnd: weekSnapshot.weekEnd,
          weekStart: weekSnapshot.weekStart,
        }
      : 'skip',
  );

  const isLoading = firebaseUser?.uid ? weeklyRuns === undefined || profile === undefined : false;
  const { days, completedDaysCount } = buildStreakDays({
    runs: weeklyRuns ?? [],
    today: weekSnapshot.today,
  });
  const maxValue = getWeeklyTarget(profile?.daysPerWeek);
  const copy = isLoading
    ? {
        title: 'Semana atual',
        description: 'Carregando seu progresso semanal.',
      }
    : getStreakCopy(completedDaysCount);

  return {
    days,
    maxValue,
    isLoading,
    title: copy.title,
    description: copy.description,
    currentValue: completedDaysCount,
  };
}
