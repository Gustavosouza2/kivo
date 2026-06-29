import { LinearGradient } from 'expo-linear-gradient';
import { LocateFixed } from 'lucide-react-native';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import MapView, {
  Marker,
  Polyline,
  type MapStyleElement,
} from 'react-native-maps';

import { themeColors } from '@/theme';

import type { MapCoordinate } from '../../utils/routePoints';
import { trackingMapStyles } from './styles';

type TrackingMapProps = {
  height: number;
  routePoints: MapCoordinate[];
  currentPosition: MapCoordinate | null;
  gpsStatus: 'tracking' | 'searching' | 'paused' | 'off';
};

const DARK_MAP_STYLE: MapStyleElement[] = [
  { elementType: 'geometry', stylers: [{ color: themeColors.background }] },
  { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: themeColors.textTertinary }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: themeColors.background }] },
  {
    featureType: 'administrative',
    elementType: 'geometry',
    stylers: [{ color: themeColors.borderSecondary }],
  },
  { featureType: 'landscape', elementType: 'geometry', stylers: [{ color: themeColors.textButton }] },
  { featureType: 'poi', elementType: 'geometry', stylers: [{ color: themeColors.cardTertinary }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: themeColors.cardTertinary }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: themeColors.cardForeground }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: themeColors.cardTertinary }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: themeColors.secondary }] },
  { featureType: 'transit', elementType: 'geometry', stylers: [{ color: themeColors.cardTertinary }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: themeColors.textButton }] },
];

const styles = trackingMapStyles();

export function TrackingMap({ height, routePoints, currentPosition, gpsStatus }: TrackingMapProps) {
  const mapRef = useRef<MapView | null>(null);
  const [isFollowing, setIsFollowing] = useState(true);
  const startPoint = routePoints[0] ?? null;
  const latestPoint = currentPosition ?? routePoints.at(-1) ?? null;
  const initialRegion = useMemo(() => getRegionBounds(routePoints, latestPoint), [latestPoint, routePoints]);
  
  const followCurrentPosition = () => {
    setIsFollowing(true);
    if (!latestPoint) return;
    mapRef.current?.animateCamera({ center: latestPoint, zoom: 18 }, { duration: 500 });
  };

  useEffect(() => {
    if (!isFollowing || !latestPoint) {
      return;
    }

    mapRef.current?.animateCamera(
      {
        center: latestPoint,
        zoom: 18,
      },
      { duration: 700 },
    );
  }, [isFollowing, latestPoint]);

  return (
    <View className={styles.container()} style={{ height }}>
      <MapView
        customMapStyle={DARK_MAP_STYLE}
        initialRegion={initialRegion}
        loadingBackgroundColor={themeColors.background}
        loadingEnabled
        loadingIndicatorColor={themeColors.primary}
        mapPadding={{ top: 76, right: 24, bottom: 120, left: 24 }}
        onPanDrag={() => setIsFollowing(false)}
        ref={mapRef}
        rotateEnabled={false}
        showsBuildings={false}
        showsCompass={false}
        showsIndoors={false}
        showsMyLocationButton={false}
        showsPointsOfInterests={false}
        showsTraffic={false}
        style={{ flex: 1 }}
        testID="track-map"
      >
        {routePoints.length > 1 && (
          <Polyline
            coordinates={routePoints}
            lineCap="round"
            lineJoin="round"
            strokeColor={themeColors.primary}
            strokeWidth={7}
          />
        )}

        {startPoint && (
          <Marker coordinate={startPoint} anchor={{ x: 0.5, y: 0.5 }}>
            <View className="h-[18px] w-[18px] rounded-full border-4 border-primary bg-textPrimary" />
          </Marker>
        )}

        {latestPoint && (
          <Marker coordinate={latestPoint} anchor={{ x: 0.5, y: 0.5 }}>
            <View className="h-7 w-7 items-center justify-center rounded-full border-[3px] border-textPrimary bg-primary">
              <View className="h-[10px] w-[10px] rounded-full bg-textButton" />
            </View>
          </Marker>
        )}
      </MapView>

      {!latestPoint && (
        <View pointerEvents="none" className={styles.searching()}>
          <Text className={styles.searchingText()}>{getGpsOverlayLabel(gpsStatus)}</Text>
        </View>
      )}

      {!isFollowing && latestPoint && (
        <Pressable
          accessibilityLabel="Voltar a seguir minha localização"
          accessibilityRole="button"
          className={styles.recenterButton()}
          onPress={followCurrentPosition}
          style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
        >
          <LocateFixed color={themeColors.primary} size={20} />
        </Pressable>
      )}

      <View pointerEvents="none" className={styles.overlay()} />
      <View pointerEvents="none" className={styles.gradient()}>
        <LinearGradient
          colors={['rgba(31,29,30,0.12)', 'rgba(31,29,30,0)', themeColors.background]}
          locations={[0, 0.55, 1]}
          style={{ flex: 1 }}
        />
      </View>
    </View>
  );
}

function getGpsOverlayLabel(status: TrackingMapProps['gpsStatus']) {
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

function getRegionBounds(routePoints: MapCoordinate[], latestPoint: MapCoordinate | null) {
  if (routePoints.length === 0) {
    return latestPoint ? { ...latestPoint, latitudeDelta: 0.012, longitudeDelta: 0.012 } : undefined;
  }

  const latitudes = routePoints.map((point) => point.latitude);
  const longitudes = routePoints.map((point) => point.longitude);
  const minLatitude = Math.min(...latitudes);
  const maxLatitude = Math.max(...latitudes);
  const minLongitude = Math.min(...longitudes);
  const maxLongitude = Math.max(...longitudes);

  return {
    latitude: (minLatitude + maxLatitude) / 2,
    longitude: (minLongitude + maxLongitude) / 2,
    latitudeDelta: Math.max(0.006, (maxLatitude - minLatitude) * 1.8),
    longitudeDelta: Math.max(0.006, (maxLongitude - minLongitude) * 1.8),
  };
}
