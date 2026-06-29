import { requireOptionalNativeModule } from 'expo-modules-core';
import type { LocationSubscription } from 'expo-location';
import { useEffect, useState } from 'react';

import { formatLocationLabelFromAddress } from '../utils/locationLabel';
import type { StoredRoutePoint } from '../utils/routePoints';

export type LocationPermissionStatus = 'granted' | 'denied' | 'undetermined';

type UseRunLocationTrackingParams = {
  enabled: boolean;
};

type UseRunLocationTrackingResult = {
  currentPosition: StoredRoutePoint | null;
  locationLabel?: string;
  locationError: string | null;
  locationPermission: LocationPermissionStatus | null;
};

const LOCATION_GRANTED: LocationPermissionStatus = 'granted';
const LOCATION_DENIED: LocationPermissionStatus = 'denied';
const LOCATION_INTERVAL_MS = 1000;
const LOCATION_DISTANCE_METERS = 3;

export function useRunLocationTracking({
  enabled,
}: UseRunLocationTrackingParams): UseRunLocationTrackingResult {
  const [currentPosition, setCurrentPosition] = useState<StoredRoutePoint | null>(null);
  const [locationPermission, setLocationPermission] = useState<LocationPermissionStatus | null>(
    null,
  );
  const [locationLabel, setLocationLabel] = useState<string | undefined>();
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function requestInitialPosition() {
      const Location = await loadLocationModule();

      if (!Location) {
        if (mounted) {
          debugTrackLocation('module.unavailable', {});
          setLocationPermission(LOCATION_DENIED);
          setLocationError('Módulo de localização indisponível');
        }
        return;
      }

      const permission = await Location.requestForegroundPermissionsAsync();
      debugTrackLocation('permission.result', {
        canAskAgain: permission.canAskAgain,
        granted: permission.granted,
        status: permission.status,
      });

      if (!mounted) {
        return;
      }

      setLocationPermission(permission.status as LocationPermissionStatus);

      if (permission.status !== LOCATION_GRANTED) {
        setLocationError('Permissão de localização negada');
        return;
      }

      const position = await readCurrentPosition(Location);
      debugTrackLocation('initialPosition.result', { position });

      if (!mounted) {
        return;
      }

      if (!position) {
        setLocationError('Localização indisponível');
        return;
      }

      setLocationError(null);
      setCurrentPosition(position);
    }

    requestInitialPosition().catch(() => {
      if (mounted) {
        debugTrackLocation('initialPosition.error', {});
        setLocationPermission(LOCATION_DENIED);
        setLocationError('Localização indisponível');
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (locationPermission !== LOCATION_GRANTED || !currentPosition) {
      return;
    }

    const position = currentPosition;
    let cancelled = false;

    async function resolveLocationLabel() {
      const Location = await loadLocationModule();

      if (!Location || cancelled) {
        debugTrackLocation('label.skipped', {
          cancelled,
          hasLocationModule: Boolean(Location),
        });
        return;
      }

      try {
        debugTrackLocation('label.reverseGeocode.input', {
          position,
        });

        const [address] = await Location.reverseGeocodeAsync({
          latitude: position.latitude,
          longitude: position.longitude,
        });
        const nextLocationLabel = formatLocationLabelFromAddress(address);

        debugTrackLocation('label.reverseGeocode.result', {
          address,
          locationLabel: nextLocationLabel,
        });

        if (!cancelled) {
          setLocationLabel(nextLocationLabel);
        }
      } catch (error) {
        debugTrackLocation('label.reverseGeocode.error', {
          message: error instanceof Error ? error.message : String(error),
          position,
        });
      }
    }

    resolveLocationLabel();

    return () => {
      cancelled = true;
    };
  }, [currentPosition, locationPermission]);

  useEffect(() => {
    if (!enabled || locationPermission !== LOCATION_GRANTED) {
      return;
    }

    let subscription: LocationSubscription | null = null;
    let cancelled = false;

    async function watchPosition() {
      const Location = await loadLocationModule();

      if (!Location || cancelled) {
        debugTrackLocation('watch.skipped', {
          cancelled,
          hasLocationModule: Boolean(Location),
        });
        return;
      }

      debugTrackLocation('watch.start', {
        distanceInterval: LOCATION_DISTANCE_METERS,
        timeInterval: LOCATION_INTERVAL_MS,
      });

      subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          distanceInterval: LOCATION_DISTANCE_METERS,
          timeInterval: LOCATION_INTERVAL_MS,
        },
        (position) => {
          const nextPosition = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            timestamp: position.timestamp,
          };

          debugTrackLocation('watch.tick', {
            accuracy: position.coords.accuracy,
            mocked: 'mocked' in position ? position.mocked : undefined,
            position: nextPosition,
          });

          setCurrentPosition(nextPosition);
        },
      );
    }

    watchPosition().catch(() => {
      if (!cancelled) {
        debugTrackLocation('watch.error', {});
        setLocationError('Localização indisponível');
      }
    });

    return () => {
      cancelled = true;
      subscription?.remove();
    };
  }, [enabled, locationPermission]);

  return { currentPosition, locationError, locationLabel, locationPermission };
}

async function loadLocationModule() {
  try {
    if (!requireOptionalNativeModule('ExpoLocation')) {
      return null;
    }

    return await import('expo-location');
  } catch {
    return null;
  }
}

type LocationModule = NonNullable<Awaited<ReturnType<typeof loadLocationModule>>>;

async function readCurrentPosition(Location: LocationModule) {
  try {
    const position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Highest,
    });
    debugTrackLocation('getCurrentPosition.success', {
      accuracy: position.coords.accuracy,
      mocked: 'mocked' in position ? position.mocked : undefined,
    });

    return {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      timestamp: position.timestamp,
    };
  } catch (error) {
    debugTrackLocation('getCurrentPosition.error', {
      message: error instanceof Error ? error.message : String(error),
    });

    const lastKnownPosition = await Location.getLastKnownPositionAsync({
      maxAge: 15_000,
      requiredAccuracy: 60,
    });
    debugTrackLocation('lastKnownPosition.result', {
      accuracy: lastKnownPosition?.coords.accuracy,
      hasPosition: Boolean(lastKnownPosition),
      mocked:
        lastKnownPosition && 'mocked' in lastKnownPosition
          ? lastKnownPosition.mocked
          : undefined,
    });

    if (!lastKnownPosition) {
      return null;
    }

    return {
      latitude: lastKnownPosition.coords.latitude,
      longitude: lastKnownPosition.coords.longitude,
      timestamp: lastKnownPosition.timestamp,
    };
  }
}

function debugTrackLocation(event: string, payload: Record<string, unknown>) {
  if (!__DEV__) {
    return;
  }

  console.log(`[TRACK_LOCATION] ${event}`, payload);
}
