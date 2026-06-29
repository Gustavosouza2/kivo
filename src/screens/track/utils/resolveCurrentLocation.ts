import { requireOptionalNativeModule } from 'expo-modules-core';

import { formatLocationLabelFromAddress } from './locationLabel';
import type { StoredRoutePoint } from './routePoints';

type ResolveCurrentLocationResult = {
  locationLabel?: string;
  position?: StoredRoutePoint;
};

export async function resolveCurrentLocation(context: string): Promise<ResolveCurrentLocationResult> {
  const Location = await loadLocationModule();

  if (!Location) {
    debugTrackLocation(`${context}.module.unavailable`, {});
    return {};
  }

  const permission = await Location.getForegroundPermissionsAsync();
  const grantedPermission = permission.granted
    ? permission
    : await Location.requestForegroundPermissionsAsync();

  debugTrackLocation(`${context}.permission`, {
    canAskAgain: grantedPermission.canAskAgain,
    granted: grantedPermission.granted,
    status: grantedPermission.status,
  });

  if (!grantedPermission.granted) {
    return {};
  }

  const position = await readCurrentPosition(Location, context);

  if (!position) {
    return {};
  }

  try {
    debugTrackLocation(`${context}.reverseGeocode.input`, { position });

    const [address] = await Location.reverseGeocodeAsync({
      latitude: position.latitude,
      longitude: position.longitude,
    });
    const locationLabel = formatLocationLabelFromAddress(address);

    debugTrackLocation(`${context}.reverseGeocode.result`, {
      address,
      locationLabel,
    });

    return { locationLabel, position };
  } catch (error) {
    debugTrackLocation(`${context}.reverseGeocode.error`, {
      message: error instanceof Error ? error.message : String(error),
      position,
    });

    return { position };
  }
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

async function readCurrentPosition(Location: LocationModule, context: string) {
  try {
    const position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Highest,
    });

    debugTrackLocation(`${context}.getCurrentPosition.success`, {
      accuracy: position.coords.accuracy,
      mocked: 'mocked' in position ? position.mocked : undefined,
    });

    return toStoredRoutePoint(position);
  } catch (error) {
    debugTrackLocation(`${context}.getCurrentPosition.error`, {
      message: error instanceof Error ? error.message : String(error),
    });

    const lastKnownPosition = await Location.getLastKnownPositionAsync({
      maxAge: 30_000,
      requiredAccuracy: 100,
    });

    debugTrackLocation(`${context}.lastKnownPosition.result`, {
      accuracy: lastKnownPosition?.coords.accuracy,
      hasPosition: Boolean(lastKnownPosition),
      mocked:
        lastKnownPosition && 'mocked' in lastKnownPosition
          ? lastKnownPosition.mocked
          : undefined,
    });

    return lastKnownPosition ? toStoredRoutePoint(lastKnownPosition) : null;
  }
}

function toStoredRoutePoint(position: {
  coords: {
    latitude: number;
    longitude: number;
  };
  timestamp: number;
}): StoredRoutePoint {
  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
    timestamp: position.timestamp,
  };
}

function debugTrackLocation(event: string, payload: Record<string, unknown>) {
  if (!__DEV__) {
    return;
  }

  console.log(`[TRACK_LOCATION] ${event}`, payload);
}
