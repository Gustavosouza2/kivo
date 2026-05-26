import { FlashList } from '@shopify/flash-list';

import type { RunActivityCardModel } from '../hooks/useHomeFeed';
import { homeScrollContent } from '../styles';
import { HomeEmpty } from './HomeEmpty';
import { HomeFooter } from './HomeFooter';
import { HomeHeader } from './HomeHeader';
import { RunCard } from './RunCard';

const renderRunCard = ({ index, item }: { index: number; item: RunActivityCardModel }) => {
  return <RunCard index={index} run={item} />;
};

type HomeProps = {
  runsPaginationStatus: 'LoadingFirstPage' | 'CanLoadMore' | 'LoadingMore' | 'Exhausted';
  runCards: RunActivityCardModel[];
  loadMoreRuns: () => void;
  weeklyRunCount: number;
  daysPerWeek: number;
  hasRuns: boolean;
  userName: string;
  greeting: string;
};

export const Home = ({
  runsPaginationStatus,
  weeklyRunCount,
  loadMoreRuns,
  daysPerWeek,
  runCards,
  userName,
  greeting,
  hasRuns,
}: HomeProps) => {
  return (
    <FlashList
      data={runCards}
      testID="home-feed-list"
      renderItem={renderRunCard}
      onEndReached={loadMoreRuns}
      onEndReachedThreshold={0.35}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerClassName={homeScrollContent()}
      ListHeaderComponent={
        <HomeHeader
          greeting={greeting}
          userName={userName}
          daysPerWeek={daysPerWeek}
          weeklyRunCount={weeklyRunCount}
        />
      }
      ListEmptyComponent={
        <HomeEmpty isLoadingFirstPage={runsPaginationStatus === 'LoadingFirstPage'} />
      }
      ListFooterComponent={
        <HomeFooter hasRuns={hasRuns} isLoadingMore={runsPaginationStatus === 'LoadingMore'} />
      }
    />
  );
};
