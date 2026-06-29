import type { LucideIcon } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { secondaryStatStyles } from './styles';

type SecondaryStatProps = {
  Icon: LucideIcon;
  color: string;
  label: string;
};

const styles = secondaryStatStyles();

export function SecondaryStat({ Icon, color, label }: SecondaryStatProps) {
  return (
    <View className={styles.container()}>
      <View className={styles.iconCircle()}>
        <Icon size={20} color={color} />
      </View>
      <Text className={styles.label()}>{label}</Text>
    </View>
  );
}
