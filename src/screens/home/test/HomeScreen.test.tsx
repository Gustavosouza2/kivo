import { fireEvent, render } from '@testing-library/react-native';
import { usePaginatedQuery, useQuery } from 'convex/react';

import { useCurrentUser, useFirebaseUser } from '@/hooks/useFirebaseUser';
import { HomeScreen } from '../HomeScreen';

jest.mock('convex/react', () => ({
  usePaginatedQuery: jest.fn(),
  useQuery: jest.fn(),
}));

jest.mock('@/hooks/useFirebaseUser', () => ({
  useFirebaseUser: jest.fn(() => ({
    uid: 'firebase-user-id',
  })),
  useCurrentUser: jest.fn(() => ({
    firebaseUser: {
      uid: 'firebase-user-id',
    },
    isLoading: false,
    user: {
      name: 'Gustavo Souza',
    },
  })),
}));

jest.mock('../hooks/getHomeGreeting', () => ({
  getHomeGreeting: () => 'Bom dia',
}));

const useQueryMock = jest.mocked(useQuery);
const usePaginatedQueryMock = jest.mocked(usePaginatedQuery);
const useCurrentUserMock = jest.mocked(useCurrentUser);
const useFirebaseUserMock = jest.mocked(useFirebaseUser);

const thisWeekRun = {
  _id: 'this-week-run',
  createdAt: Date.now(),
  startedAt: Date.now(),
};

const runs = [
  {
    _id: 'run-1',
    title: 'Morning Run',
    location: 'Central Park, NYC',
    status: 'completed',
    startedAt: 1748200000000,
    movingTimeSeconds: 2535,
    distanceMeters: 7500,
    avgPaceSecPerKm: 338,
    achievementUnlocked: 'new_record',
    streakDays: 5,
  },
  {
    _id: 'run-2',
    title: 'Evening Run',
    location: 'Brooklyn Bridge',
    status: 'completed',
    startedAt: 1748113600000,
    movingTimeSeconds: 1800,
    distanceMeters: 5000,
    avgPaceSecPerKm: 360,
    streakDays: 4,
  },
];

function mockHomeQueries({
  loadMore = jest.fn(),
  results = runs,
  status = 'Exhausted',
  weeklyRuns = [thisWeekRun],
}: {
  loadMore?: jest.Mock;
  results?: typeof runs;
  status?: 'LoadingFirstPage' | 'CanLoadMore' | 'LoadingMore' | 'Exhausted';
  weeklyRuns?: (typeof thisWeekRun)[];
} = {}) {
  useQueryMock.mockImplementation((...queryArgs) => {
    const args = queryArgs[1];

    if (args && typeof args === 'object' && 'weekStart' in args) {
      return weeklyRuns;
    }

    return { daysPerWeek: 3 };
  });
  usePaginatedQueryMock.mockReturnValue({
    isLoading: status === 'LoadingFirstPage' || status === 'LoadingMore',
    loadMore,
    results,
    status,
  } as ReturnType<typeof usePaginatedQuery>);

  return { loadMore };
}

describe('HomeScreen', () => {
  beforeEach(() => {
    useQueryMock.mockReset();
    usePaginatedQueryMock.mockReset();
    useFirebaseUserMock.mockReturnValue({
      uid: 'firebase-user-id',
    } as ReturnType<typeof useFirebaseUser>);
    useCurrentUserMock.mockReturnValue({
      firebaseUser: {
        uid: 'firebase-user-id',
      },
      isLoading: false,
      user: {
        name: 'Gustavo Souza',
      },
    } as ReturnType<typeof useCurrentUser>);
  });

  it('renders the app home structure with streak and activity area', () => {
    mockHomeQueries();

    const { getByLabelText, getByTestId, getByText } = render(<HomeScreen />);

    expect(getByText('Bom dia')).toBeOnTheScreen();
    expect(getByText('Gustavo Souza')).toBeOnTheScreen();
    expect(getByLabelText('Notificações')).toBeOnTheScreen();
    expect(getByTestId('home-streak-card')).toBeOnTheScreen();
    expect(getByText('1/3')).toBeOnTheScreen();
    expect(getByText('Atividades recentes')).toBeOnTheScreen();
    expect(getByTestId('home-activity-card-run-1')).toBeOnTheScreen();
    expect(getByTestId('home-activity-card-run-2')).toBeOnTheScreen();
    expect(getByText('Morning Run')).toBeOnTheScreen();
    expect(getByText('Central Park, NYC')).toBeOnTheScreen();
    expect(getByText('Evening Run')).toBeOnTheScreen();
    expect(getByText('Brooklyn Bridge')).toBeOnTheScreen();
    expect(getByText(/7\.5/)).toBeOnTheScreen();
    expect(getByText(/5:38/)).toBeOnTheScreen();
    expect(getByText('42:15')).toBeOnTheScreen();
    expect(getByText('Melhor marca')).toBeOnTheScreen();
  });

  it('keeps long user names constrained in the header', () => {
    useCurrentUserMock.mockReturnValue({
      firebaseUser: {
        uid: 'firebase-user-id',
      },
      isLoading: false,
      user: {
        name: 'Gustavo Leonildo de Souza Nome Muito Grande Para Teste',
      },
    } as ReturnType<typeof useCurrentUser>);
    mockHomeQueries();

    const { getByText } = render(<HomeScreen />);

    expect(getByText('Gustavo Leonildo de Souza Nome Muito Grande Para Teste')).toHaveProp(
      'numberOfLines',
      1,
    );
  });

  it('renders the activity empty state when the user has no completed runs', () => {
    mockHomeQueries({ results: [] });

    const { getByTestId, getByText, queryByText } = render(<HomeScreen />);

    expect(getByTestId('home-activity-card-empty')).toBeOnTheScreen();
    expect(getByText('Nenhuma corrida registrada')).toBeOnTheScreen();
    expect(queryByText('Central Park, NYC')).toBeNull();
  });

  it('loads the next page when the feed reaches the end', () => {
    const loadMore = jest.fn();
    mockHomeQueries({ loadMore, status: 'CanLoadMore' });

    const { getByTestId } = render(<HomeScreen />);

    fireEvent(getByTestId('home-feed-list'), 'onEndReached');

    expect(loadMore).toHaveBeenCalledWith(10);
  });
});
