import { SafeAreaView } from 'react-native-safe-area-context';

import { Home } from './components/Home';
import { useHomeFeed } from './hooks/useHomeFeed';
import { useStreakCard } from './hooks/useStreakCard';
import { homeScreen } from './styles';

export function HomeScreen() {
  const streakCard = useStreakCard();
  const { hasRuns, runCards, userName, greeting, loadMoreRuns, runsPaginationStatus } =
    useHomeFeed();

  return (
    <SafeAreaView className={homeScreen()} edges={['top', 'left', 'right']}>
      <Home
        hasRuns={hasRuns}
        runCards={runCards}
        userName={userName}
        greeting={greeting}
        streakCard={streakCard}
        loadMoreRuns={loadMoreRuns}
        runsPaginationStatus={runsPaginationStatus}
      />
    </SafeAreaView>
  );
}
