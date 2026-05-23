import { fireEvent, render } from '@testing-library/react-native';
import { Text } from 'react-native';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '.';

describe('Card', () => {
  it('renders composed card content', () => {
    const { getByText } = render(
      <Card testID="run-card">
        <CardContent>
          <CardHeader>
            <CardDescription>Corrida matinal</CardDescription>
            <CardTitle>Central Park, NYC</CardTitle>
          </CardHeader>

          <Text>7.5 km</Text>

          <CardFooter>
            <Text>Melhor marca</Text>
          </CardFooter>
        </CardContent>
      </Card>,
    );

    expect(getByText('Corrida matinal')).toBeOnTheScreen();
    expect(getByText('Central Park, NYC')).toBeOnTheScreen();
    expect(getByText('7.5 km')).toBeOnTheScreen();
    expect(getByText('Melhor marca')).toBeOnTheScreen();
  });

  it('keeps the design radius and applies style variants', () => {
    const { getByTestId } = render(
      <Card testID="streak-card" variant="success" className="min-h-[256px]">
        <CardContent testID="streak-content" spacing="compact">
          <Text>5 semanas</Text>
        </CardContent>
      </Card>,
    );

    expect(getByTestId('streak-card').props.className).toContain('rounded-[34px]');
    expect(getByTestId('streak-card').props.className).toContain('shadow-[#3CC972]/15');
    expect(getByTestId('streak-card').props.className).toContain('min-h-[256px]');
    expect(getByTestId('streak-content').props.className).toContain('p-5');
  });

  it('supports headless press behavior without owning card content', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <Card testID="history-card" onPress={onPress}>
        <CardContent>
          <Text>Item do histórico de corrida</Text>
        </CardContent>
      </Card>,
    );

    fireEvent.press(getByTestId('history-card'));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(getByTestId('history-card').props.accessibilityRole).toBe('button');
  });
});
