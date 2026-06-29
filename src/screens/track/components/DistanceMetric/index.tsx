import { Text, View } from 'react-native';

import { distanceMetricStyles } from './styles';

type DistanceMetricProps = {
  value: string;
};

const styles = distanceMetricStyles();

export function DistanceMetric({ value }: DistanceMetricProps) {
  return (
    <View className={styles.container()}>
      <Text className={styles.label()}>DISTÂNCIA</Text>
      <View className={styles.valueRow()}>
        <Text adjustsFontSizeToFit className={styles.value()} numberOfLines={1}>
          {value}
        </Text>
        <Text className={styles.unit()}>km</Text>
      </View>
    </View>
  );
}
