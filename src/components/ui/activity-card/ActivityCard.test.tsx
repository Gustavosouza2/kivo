import { render } from '@testing-library/react-native';

import { ActivityCard, type ActivityBadge, type ActivityStat } from '.';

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
    expect(getByText('42:15').props.className).toContain('text-[26px]');
  });
});
