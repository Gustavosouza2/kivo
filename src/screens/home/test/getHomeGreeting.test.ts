import { getHomeGreeting } from '../hooks/getHomeGreeting';

describe('getHomeGreeting', () => {
  it.each([
    [0, 'Boa madrugada'],
    [4, 'Boa madrugada'],
    [5, 'Bom dia'],
    [11, 'Bom dia'],
    [12, 'Boa tarde'],
    [18, 'Boa tarde'],
    [19, 'Boa noite'],
    [23, 'Boa noite'],
  ])('returns %s hour greeting as %s', (hour, greeting) => {
    const date = new Date(2026, 0, 1, hour);

    expect(getHomeGreeting(date)).toBe(greeting);
  });
});
