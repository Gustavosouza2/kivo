import { render } from '@testing-library/react-native';

import { type ActivityBadge, ActivityCard, type ActivityStat } from '.';

const badges: ActivityBadge[] = [
  {
    id: 'personal-best',
    label: 'Melhor marca',
    tone: 'warning',
  },
];

const stats: ActivityStat[] = [
  {
    id: 'distance',
    label: 'Distância',
    unit: 'km',
    value: '7.5',
  },
  {
    id: 'time',
    label: 'Tempo',
    value: '42:15',
  },
];

describe('ActivityCard', () => {
  it('renders activity data from props', () => {
    const { getByTestId, getByText } = render(
      <ActivityCard
        badges={badges}
        dateLabel="Hoje"
        stats={stats}
        testID="activity-card"
        title="Central Park, NYC"
        type="Corrida matinal"
      />,
    );

    expect(getByTestId('activity-card')).toBeOnTheScreen();
    expect(getByText('Corrida matinal')).toBeOnTheScreen();
    expect(getByText('Central Park, NYC')).toBeOnTheScreen();
    expect(getByText('Hoje')).toBeOnTheScreen();
    expect(getByText('Melhor marca')).toBeOnTheScreen();
  });

  it('uses compact mobile typography classes', () => {
    const { getByText } = render(
      <ActivityCard
        dateLabel="Hoje"
        stats={stats}
        title="Central Park, NYC"
        type="Corrida matinal"
      />,
    );

    expect(getByText('Central Park, NYC').props.className).toContain('text-[22px]');
    expect(getByText('42:15').props.className).toContain('text-[22px]');
  });

  it('renders the run history empty state when the request has no results', () => {
    const { getByTestId, getByText, queryByText } = render(
      <ActivityCard isEmpty testID="activity-card" />,
    );

    expect(getByTestId('activity-card-empty')).toBeOnTheScreen();
    expect(getByText('Histórico')).toBeOnTheScreen();
    expect(getByText('Nenhuma corrida registrada')).toBeOnTheScreen();
    expect(
      getByText('Distância, ritmo e tempo aparecem aqui depois da primeira corrida.'),
    ).toBeOnTheScreen();
    expect(queryByText('Hoje')).toBeNull();
  });
});
