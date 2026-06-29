import { Pause, Play } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { themeColors } from '@/theme';

import { HoldToFinishButton } from '../HoldToFinishButton';
import { trackingActionsStyles } from './styles';

type TrackingActionsProps = {
  isFinishing?: boolean;
  status: 'idle' | 'active' | 'paused';
  onStart?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onStop?: () => void;
};

const styles = trackingActionsStyles();

export function TrackingActions({
  isFinishing = false,
  status,
  onStart,
  onPause,
  onResume,
  onStop,
}: TrackingActionsProps) {
  const isPaused = status === 'paused';
  const isIdle = status === 'idle';
  const label = isIdle ? 'Iniciar' : isPaused ? 'Retomar' : 'Pausar';
  const Icon = isIdle || isPaused ? Play : Pause;
  const onPrimaryPress = isIdle ? onStart : isPaused ? onResume : onPause;

  if (isIdle) {
    return (
      <View className={styles.idleContainer()}>
        <Pressable
          accessibilityLabel="Iniciar corrida"
          accessibilityRole="button"
          disabled={isFinishing}
          onPress={onPrimaryPress}
          className={styles.startButton()}
          style={({ pressed }) => ({ opacity: pressed || isFinishing ? 0.72 : 1 })}
          testID="track-pause-button"
        >
          <Play fill={themeColors.textButton} size={34} color={themeColors.textButton} />
        </Pressable>
        <Text className={styles.startLabel()}>INICIAR</Text>
      </View>
    );
  }

  return (
    <View className={styles.container()}>
      <View className={styles.finishGroup()}>
        <HoldToFinishButton disabled={isFinishing} onFinish={onStop} />
      </View>

      <View className={styles.primaryGroup()}>
        <Pressable
          accessibilityLabel={`${label} corrida`}
          accessibilityRole="button"
          disabled={isFinishing}
          onPress={onPrimaryPress}
          className={styles.primary()}
          style={({ pressed }) => ({ opacity: pressed || isFinishing ? 0.68 : 1 })}
          testID="track-pause-button"
        >
          <Icon
            fill={isPaused ? themeColors.textButton : 'transparent'}
            size={32}
            color={themeColors.textButton}
          />
        </Pressable>
        <Text className={styles.label()}>{label.toUpperCase()}</Text>
      </View>
    </View>
  );
}
