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
