import { render } from '@testing-library/react-native';

import { ActivityCard, type ActivityBadge, type ActivityStat } from '.';

const badges: ActivityBadge[] = [
  {
    id: 'personal-best',
    label: 'Personal Best',
    tone: 'warning',
  },
];

const stats: ActivityStat[] = [
  {
    id: 'distance',
    label: 'Distance',
    unit: 'km',
    value: '7.5',
  },
  {
    id: 'time',
    label: 'Time',
    value: '42:15',
  },
];

describe('ActivityCard', () => {
  it('renders activity data from props', () => {
    const { getByTestId, getByText } = render(
      <ActivityCard
        badges={badges}
        dateLabel="Today"
        stats={stats}
        testID="activity-card"
        title="Central Park, NYC"
        type="Morning run"
      />,
    );

    expect(getByTestId('activity-card')).toBeOnTheScreen();
    expect(getByText('Morning run')).toBeOnTheScreen();
    expect(getByText('Central Park, NYC')).toBeOnTheScreen();
    expect(getByText('Today')).toBeOnTheScreen();
    expect(getByText('Personal Best')).toBeOnTheScreen();
  });

  it('uses compact mobile typography classes', () => {
    const { getByText } = render(
      <ActivityCard dateLabel="Today" stats={stats} title="Central Park, NYC" type="Morning run" />,
    );

    expect(getByText('Central Park, NYC').props.className).toContain('text-[22px]');
    expect(getByText('42:15').props.className).toContain('text-[26px]');
  });
});
