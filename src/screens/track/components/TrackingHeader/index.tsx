import { Text, View } from 'react-native';


import { trackingHeaderStyles } from './styles';

type TrackingHeaderProps = {
  gpsLabel: string;
  status: 'idle' | 'active' | 'paused';
  top: number;
};


function getTitle(status: TrackingHeaderProps['status']) {
  if (status === 'idle') return 'PRONTO PARA CORRER';
  if (status === 'paused') return 'CORRIDA PAUSADA';
  return 'CORRIDA EM ANDAMENTO';
}

const styles = trackingHeaderStyles();

export function TrackingHeader({ gpsLabel, status, top }: TrackingHeaderProps) {
  return (
    <View className={styles.container()} style={{ top }}>
      <Text className={styles.title()}>{getTitle(status)}</Text>
      <View className={styles.gpsPill()}>
        <View className={styles.gpsDot()} />
        <Text className={styles.gpsText()}>{gpsLabel}</Text>
      </View>
    </View>
  );
}

