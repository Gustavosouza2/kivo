import { Text, View } from 'react-native';

import { metricCardStyles } from './styles';

type MetricCardProps = {
  divider?: boolean;
  label: string;
  value: string;
  unit?: string;
};

const styles = metricCardStyles();

export function MetricCard({ divider = false, label, value, unit }: MetricCardProps) {
  return (
    <View className={styles.container({ divider })}>
      <Text className={styles.label()}>{label}</Text>
      <Text adjustsFontSizeToFit className={styles.value()} numberOfLines={1}>
        {value}
      </Text>
      {!!unit && <Text className={styles.unit()}>{unit}</Text>}
    </View>
  );
}
