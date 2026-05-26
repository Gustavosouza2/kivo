import { Footprints } from 'lucide-react-native';
import { Text, View, type ViewProps } from 'react-native';
import Svg, { Circle, Line, Polyline } from 'react-native-svg';

import theme from '@/theme';
import {
  emptyBadge,
  emptyBadgeText,
  emptyContainer,
  emptyContent,
  emptyDescription,
  emptyGlow,
  emptyHeader,
  emptyRouteCard,
  emptyTitle,
} from './styles';

type EmptyComponentProps = ViewProps & {
  description?: string;
  testID?: string;
  title?: string;
};

export function EmptyComponent({
  description = 'Distância, ritmo e tempo aparecem aqui depois da primeira corrida.',
  testID = 'empty-state',
  title = 'Nenhuma corrida registrada',
  className = '',
  ...props
}: EmptyComponentProps) {
  return (
    <View
      accessibilityRole="summary"
      className={emptyContainer({ className })}
      testID={testID}
      {...props}
    >
      <View pointerEvents="none" className={emptyGlow()} />

      <View className={emptyHeader()}>
        <View className={emptyBadge()}>
          <Footprints size={13} color={theme.primary} strokeWidth={2.2} />
          <Text className={emptyBadgeText()}>Histórico</Text>
        </View>
      </View>

      <View className={emptyRouteCard()}>
        <Svg width="100%" height="100%" viewBox="0 0 320 52">
          <Line
            x1="0"
            x2="320"
            y1="17"
            y2="17"
            stroke={theme.secondary}
            strokeWidth="1"
            opacity="0.28"
          />
          <Line
            x1="0"
            x2="320"
            y1="35"
            y2="35"
            stroke={theme.secondary}
            strokeWidth="1"
            opacity="0.28"
          />
          <Line
            x1="78"
            x2="78"
            y1="0"
            y2="52"
            stroke={theme.secondary}
            strokeWidth="1"
            opacity="0.22"
          />
          <Line
            x1="196"
            x2="196"
            y1="0"
            y2="52"
            stroke={theme.secondary}
            strokeWidth="1"
            opacity="0.22"
          />
          <Polyline
            points="20,38 62,29 102,34 148,15 194,21 232,11 300,18"
            fill="none"
            stroke={theme.primary}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
          />
          <Circle
            cx="20"
            cy="38"
            r="5"
            fill={theme.background}
            stroke={theme.primary}
            strokeWidth="4"
          />
          <Circle cx="300" cy="18" r="5" fill={theme.primary} />
        </Svg>
      </View>

      <View className={emptyContent()}>
        <Text className={emptyTitle()}>{title}</Text>
        <Text className={emptyDescription()}>{description}</Text>
      </View>
    </View>
  );
}
