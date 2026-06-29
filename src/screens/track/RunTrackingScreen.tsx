import { Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { DistanceMetric } from './components/DistanceMetric';
import { MetricCard } from './components/MetricCard';
import { TrackingActions } from './components/TrackingActions';
import { TrackingHeader } from './components/TrackingHeader';
import { TrackingMap } from './components/TrackingMap';
import { useActiveRunTracking } from './hooks/useActiveRunTracking';
import { trackingStyles } from './styles';

const TAB_BAR_HEIGHT = 72;

function getResponsiveLayout(height: number) {
  const panelTop = Math.round(Math.min(Math.max(height * 0.34, 216), 304));
  return { mapHeight: panelTop + 128, panelTop };
}

export function RunTrackingScreen() {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { mapHeight, panelTop } = getResponsiveLayout(height);
  const headerTop = Math.max(insets.top + 12, 52);

  const tracking = useActiveRunTracking();
  const panelBottomPadding = TAB_BAR_HEIGHT + Math.max(insets.bottom, 8) + 4;
  const styles = trackingStyles();

  return (
    <SafeAreaView edges={['left', 'right']} className={styles.screen()}>
      <TrackingMap
        height={mapHeight}
        gpsStatus={tracking.gpsStatus}
        routePoints={tracking.routePoints}
        currentPosition={tracking.currentPosition}
      />
      <TrackingHeader
        gpsLabel={getGpsLabel(tracking.gpsStatus)}
        status={tracking.status}
        top={headerTop}
      />

      <View className={styles.panel()} style={{ top: panelTop }}>
        <View className={styles.panelContent()} style={{ paddingBottom: panelBottomPadding }}>
          <View className="pt-8">
            <View className={styles.handle()} />

            <View className={styles.panelHeader()}>
              <Text className={styles.panelTitle()}>RESUMO DA CORRIDA</Text>
              <View className={styles.statusPill()}>
                <View className={styles.statusDot()} />
                <Text className={styles.statusText()}>{getStatusLabel(tracking.status)}</Text>
              </View>
            </View>

            <DistanceMetric value={tracking.metrics.distance} />

            <View className={styles.metricsRow()}>
              <MetricCard label="RITMO" value={tracking.metrics.currentPace} unit="min/km" />
              <MetricCard
                divider
                label="BPM"
                value={getHeartRateValue(tracking.metrics.heartRate)}
              />
              <MetricCard divider label="TEMPO" value={tracking.metrics.duration} />
            </View>
          </View>

          <View>
            {!!tracking.actionError && (
              <Text className={styles.errorText()} testID="track-action-error">
                {tracking.actionError}
              </Text>
            )}

            <TrackingActions
              isFinishing={tracking.isFinishing || tracking.isLoading}
              onPause={tracking.pauseRun}
              onResume={tracking.resumeRun}
              onStart={tracking.startRun}
              onStop={tracking.finishRun}
              status={tracking.status}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export const TrackScreen = RunTrackingScreen;

function getGpsLabel(
  status: ReturnType<typeof useActiveRunTracking>['gpsStatus'],
) {
  switch (status) {
    case 'tracking':
      return 'GPS RASTREANDO';
    case 'paused':
      return 'GPS PAUSADO';
    case 'off':
      return 'GPS DESLIGADO';
    default:
      return 'GPS PROCURANDO';
  }
}

function getStatusLabel(status: ReturnType<typeof useActiveRunTracking>['status']) {
  switch (status) {
    case 'paused':
      return 'PAUSADA';
    case 'active':
      return 'EM MOVIMENTO';
    default:
      return 'PRONTA';
  }
}

function getHeartRateValue(formattedHeartRate: string) {
  return formattedHeartRate.replace(' bpm', '');
}
