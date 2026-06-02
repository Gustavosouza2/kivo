import { buildStreakDays, getCurrentWeekRange } from '../hooks/streakCardModel';

describe('useStreakCard helpers', () => {
  it('starts the current week on Monday', () => {
    const { weekStart, weekEnd } = getCurrentWeekRange(new Date(2026, 5, 4, 12));

    expect(weekStart).toEqual(new Date(2026, 5, 1, 0, 0, 0, 0));
    expect(weekEnd).toEqual(new Date(2026, 5, 8, 0, 0, 0, 0));
  });

  it('marks Monday active when Monday has no completed run', () => {
    const today = new Date(2026, 5, 1, 12);

    const { days, completedDaysCount } = buildStreakDays({
      runs: [],
      today,
    });

    expect(completedDaysCount).toBe(0);
    expect(days[0]).toMatchObject({ id: 'monday', status: 'active' });
    expect(days.slice(1).every((day) => day.status === 'pending')).toBe(true);
  });

  it('marks completed days once and today active when not completed', () => {
    const today = new Date(2026, 5, 4, 12);
    const mondayRun = new Date(2026, 5, 1, 8).getTime();
    const wednesdayRun = new Date(2026, 5, 3, 8).getTime();

    const { days, completedDaysCount } = buildStreakDays({
      runs: [
        { startedAt: mondayRun },
        { startedAt: mondayRun + 60 * 60 * 1000 },
        { startedAt: wednesdayRun },
      ],
      today,
    });

    expect(completedDaysCount).toBe(2);
    expect(days[0]).toMatchObject({ id: 'monday', status: 'completed' });
    expect(days[2]).toMatchObject({ id: 'wednesday', status: 'completed' });
    expect(days[3]).toMatchObject({ id: 'thursday', status: 'active' });
  });

  it('marks today completed instead of active when today has a completed run', () => {
    const today = new Date(2026, 5, 4, 12);

    const { days, completedDaysCount } = buildStreakDays({
      runs: [{ startedAt: new Date(2026, 5, 4, 7).getTime() }],
      today,
    });

    expect(completedDaysCount).toBe(1);
    expect(days[3]).toMatchObject({ id: 'thursday', status: 'completed' });
  });

  it('ignores runs from last week and future dates', () => {
    const today = new Date(2026, 5, 4, 12);

    const { days, completedDaysCount } = buildStreakDays({
      runs: [
        { startedAt: new Date(2026, 4, 31, 8).getTime() },
        { startedAt: new Date(2026, 5, 5, 8).getTime() },
      ],
      today,
    });

    expect(completedDaysCount).toBe(0);
    expect(days[3]).toMatchObject({ id: 'thursday', status: 'active' });
  });
});
