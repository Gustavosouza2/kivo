import { render } from '@testing-library/react-native';
import type { ComponentProps } from 'react';

import { StreakCard, type StreakDay } from '.';
import { streakDayCircle } from './styles';

describe('StreakCard', () => {
  const defaultProps = {
    title: 'Semana atual',
    description: 'Complete uma corrida para iniciar sua sequência.',
    currentValue: 0,
    maxValue: 3,
    days: [
      { id: 'monday', label: 'S', status: 'active' },
      { id: 'tuesday', label: 'T', status: 'pending' },
      { id: 'wednesday', label: 'Q', status: 'pending' },
    ],
  } satisfies ComponentProps<typeof StreakCard>;

  it('renders the provided streak summary', () => {
    const { getByText } = render(<StreakCard {...defaultProps} />);

    expect(getByText('Semana atual')).toBeOnTheScreen();
    expect(getByText('Complete uma corrida para iniciar sua sequência.')).toBeOnTheScreen();
    expect(getByText('0/3')).toBeOnTheScreen();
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
    const { getByTestId } = render(
      <StreakCard {...defaultProps} testID="streak-card" className="mx-5" />,
    );

    const className = getByTestId('streak-card').props.className;

    expect(className).toContain('rounded-[34px]');
    expect(className).toContain('bg-cardBackground');
    expect(className).toContain('border-secondary');
    expect(className).toContain('mx-5');
  });

  it('keeps async status transitions out of NativeWind shadow and opacity utilities', () => {
    const pendingClassName = streakDayCircle({ status: 'pending' });
    const completedClassName = streakDayCircle({ status: 'completed' });

    expect(pendingClassName).not.toContain('/');
    expect(completedClassName).not.toContain('shadow-');
  });
});
