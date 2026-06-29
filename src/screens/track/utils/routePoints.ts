export type ExistingRoutePoint = {
  latitude?: number;
  longitude?: number;
  lat?: number;
  lng?: number;
  timestamp?: number;
};

export type MapCoordinate = {
  latitude: number;
  longitude: number;
};

export type StoredRoutePoint = MapCoordinate & {
  timestamp?: number;
};

const MAX_PERSISTED_ROUTE_POINTS = 2000;

export function toMapCoordinates(routePoints: ExistingRoutePoint[] = []): MapCoordinate[] {
  return routePoints
    .map((point) => ({
      latitude: point.latitude ?? point.lat,
      longitude: point.longitude ?? point.lng,
    }))
    .filter(
      (point): point is MapCoordinate =>
        typeof point.latitude === 'number' &&
        Number.isFinite(point.latitude) &&
        typeof point.longitude === 'number' &&
        Number.isFinite(point.longitude),
    );
}

export function toStoredRoutePoints(routePoints: ExistingRoutePoint[] = []): StoredRoutePoint[] {
  return routePoints
    .map((point): StoredRoutePoint | null => {
      const latitude = point.latitude ?? point.lat;
      const longitude = point.longitude ?? point.lng;

      if (
        typeof latitude !== 'number' ||
        !Number.isFinite(latitude) ||
        typeof longitude !== 'number' ||
        !Number.isFinite(longitude)
      ) {
        return null;
      }

      const storedPoint: StoredRoutePoint = {
        latitude,
        longitude,
      };

      if (typeof point.timestamp === 'number') {
        storedPoint.timestamp = point.timestamp;
      }

      return storedPoint;
    })
    .filter((point): point is StoredRoutePoint => point !== null);
}

export function getDistanceMeters(from: MapCoordinate, to: MapCoordinate) {
  const earthRadiusMeters = 6371000;
  const latitudeDelta = toRadians(to.latitude - from.latitude);
  const longitudeDelta = toRadians(to.longitude - from.longitude);
  const fromLatitude = toRadians(from.latitude);
  const toLatitude = toRadians(to.latitude);

  const a =
    Math.sin(latitudeDelta / 2) * Math.sin(latitudeDelta / 2) +
    Math.cos(fromLatitude) *
      Math.cos(toLatitude) *
      Math.sin(longitudeDelta / 2) *
      Math.sin(longitudeDelta / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusMeters * c;
}

export function downsampleRoutePoints<T extends MapCoordinate>(routePoints: T[]) {
  if (routePoints.length <= MAX_PERSISTED_ROUTE_POINTS) {
    return routePoints;
  }

  const lastIndex = routePoints.length - 1;
  const step = lastIndex / (MAX_PERSISTED_ROUTE_POINTS - 1);

  return Array.from({ length: MAX_PERSISTED_ROUTE_POINTS }, (_, index) => {
    if (index === MAX_PERSISTED_ROUTE_POINTS - 1) {
      return routePoints[lastIndex];
    }

    return routePoints[Math.floor(index * step)];
  });
}

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}
