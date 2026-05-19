import { render } from '@testing-library/react-native';

import { StreakCard, type StreakDay } from '.';

describe('StreakCard', () => {
  it('renders the default streak summary', () => {
    const { getByText } = render(<StreakCard />);

    expect(getByText('5 Weeks')).toBeOnTheScreen();
    expect(getByText("You're on fire! Keep it up.")).toBeOnTheScreen();
    expect(getByText('2/5')).toBeOnTheScreen();
  });

  it('renders custom streak data', () => {
    const days: StreakDay[] = [
      { label: 'S', status: 'completed' },
      { label: 'M', status: 'active' },
      { label: 'T', status: 'pending' },
    ];

    const { getByText, getAllByText } = render(
      <StreakCard
        title="3 Days"
        description="Keep the rhythm."
        currentValue={2}
        maxValue={3}
        days={days}
      />,
    );

    expect(getByText('3 Days')).toBeOnTheScreen();
    expect(getByText('Keep the rhythm.')).toBeOnTheScreen();
    expect(getByText('2/3')).toBeOnTheScreen();
    expect(getAllByText('S')).toHaveLength(1);
    expect(getAllByText('M')).toHaveLength(1);
    expect(getAllByText('T')).toHaveLength(1);
  });

  it('uses the Card visual foundation with the streak surface classes', () => {
    const { getByTestId } = render(<StreakCard testID="streak-card" className="mx-5" />);

    const className = getByTestId('streak-card').props.className;

    expect(className).toContain('rounded-[34px]');
    expect(className).toContain('bg-cardBackground');
    expect(className).toContain('border-secondary');
    expect(className).toContain('mx-5');
  });
});
