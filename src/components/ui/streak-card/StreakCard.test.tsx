import { render } from '@testing-library/react-native';

import { StreakCard, type StreakDay } from '.';

describe('StreakCard', () => {
  it('renders the default streak summary', () => {
    const { getByText } = render(<StreakCard />);

    expect(getByText('5 semanas')).toBeOnTheScreen();
    expect(getByText('Você está em uma boa sequência. Continue assim.')).toBeOnTheScreen();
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
        title="3 dias"
        description="Mantenha o ritmo."
        currentValue={2}
        maxValue={3}
        days={days}
      />,
    );

    expect(getByText('3 dias')).toBeOnTheScreen();
    expect(getByText('Mantenha o ritmo.')).toBeOnTheScreen();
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
