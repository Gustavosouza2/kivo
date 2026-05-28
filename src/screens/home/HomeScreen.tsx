import { SafeAreaView } from 'react-native-safe-area-context';

import { Home } from './components/Home';
import { useHomeFeed } from './hooks/useHomeFeed';
import { homeScreen } from './styles';

export function HomeScreen() {
  const {
    hasRuns,
    runCards,
    userName,
    greeting,
    daysPerWeek,
    loadMoreRuns,
    weeklyRunCount,
    runsPaginationStatus,
  } = useHomeFeed();

  return (
    <SafeAreaView className={homeScreen()} edges={['top', 'left', 'right']}>
      <Home
        hasRuns={hasRuns}
        runCards={runCards}
        userName={userName}
        greeting={greeting}
        daysPerWeek={daysPerWeek}
        loadMoreRuns={loadMoreRuns}
        weeklyRunCount={weeklyRunCount}
        runsPaginationStatus={runsPaginationStatus}
      />
    </SafeAreaView>
  );
}
