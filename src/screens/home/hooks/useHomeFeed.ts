import { usePaginatedQuery } from 'convex/react';

import { useCurrentUser } from '@/hooks/useFirebaseUser';
import { api } from '../../../../convex/_generated/api';
import { getHomeGreeting } from '../utils/getHomeGreeting';
import { toRunActivityCard } from '../utils/runActivityCard';

export type { RunActivityCardModel } from '../types';

const RUNS_PAGE_SIZE = 10;

export function useHomeFeed() {
  const { firebaseUser, user } = useCurrentUser();

  const {
    results: completedRuns,
    status: runsPaginationStatus,
    loadMore,
  } = usePaginatedQuery(
    api.runs.listCompletedByFirebaseUid,
    firebaseUser?.uid ? { firebaseUid: firebaseUser.uid } : 'skip',
    { initialNumItems: RUNS_PAGE_SIZE },
  );

  if (__DEV__) {
    console.log(
      '[TRACK_LOCATION] home.completedRuns',
      completedRuns.slice(0, 5).map((run) => ({
        id: run._id,
        location: run.location,
        routePointsCount: run.routePoints?.length ?? 0,
        startedAt: run.startedAt,
      })),
    );
  }

  const runCards = completedRuns.map(toRunActivityCard);

  function loadMoreRuns() {
    if (runsPaginationStatus === 'CanLoadMore') {
      loadMore(RUNS_PAGE_SIZE);
    }
  }

  return {
    runCards,
    loadMoreRuns,
    runsPaginationStatus,
    greeting: getHomeGreeting(),
    hasRuns: runCards.length > 0,
    userName: user?.name || 'Usuário',
  };
}
