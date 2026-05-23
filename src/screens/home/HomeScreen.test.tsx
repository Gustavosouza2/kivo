import { render } from '@testing-library/react-native';
import { useQuery } from 'convex/react';

import { HomeScreen } from './HomeScreen';

jest.mock('convex/react', () => ({
  useQuery: jest.fn(),
}));

jest.mock('@/hooks/useFirebaseUser', () => ({
  useFirebaseUser: () => ({
    displayName: 'Gustavo Souza',
    uid: 'firebase-user-id',
  }),
}));

jest.mock('./getHomeGreeting', () => ({
  getHomeGreeting: () => 'Bom dia',
}));

const useQueryMock = jest.mocked(useQuery);

describe('HomeScreen', () => {
  beforeEach(() => {
    useQueryMock.mockReturnValue({ daysPerWeek: 3 });
  });

  it('renders the app home structure with streak and activity area', () => {
    const { getByLabelText, getByTestId, getByText } = render(<HomeScreen />);

    expect(getByText('Bom dia')).toBeOnTheScreen();
    expect(getByText('Gustavo Souza')).toBeOnTheScreen();
    expect(getByLabelText('Notificações')).toBeOnTheScreen();
    expect(getByTestId('home-streak-card')).toBeOnTheScreen();
    expect(getByText('3/3')).toBeOnTheScreen();
    expect(getByText('Atividades recentes')).toBeOnTheScreen();
    expect(getByTestId('home-activity-card')).toBeOnTheScreen();
    expect(getByText('Central Park, NYC')).toBeOnTheScreen();
    expect(getByText('Melhor marca')).toBeOnTheScreen();
  });
});
