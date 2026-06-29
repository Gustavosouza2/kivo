import { create } from 'zustand';

import { getDistanceMeters, type StoredRoutePoint, toStoredRoutePoints } from '@/screens/track/utils/routePoints';

export type ActiveRunStatus = 'idle' | 'active' | 'paused';

type ActiveRunTrackingState = {
  convexRunId?: string;
  status: ActiveRunStatus;
  startedAt?: number;
  pausedAt?: number;
  pausedDurationSeconds: number;
  pausesCount: number;
  distanceMeters: number;
  routePoints: StoredRoutePoint[];
  heartRateBpm?: number;
  reset: () => void;
  start: (params: { convexRunId?: string; startedAt: number; routePoints?: StoredRoutePoint[] }) => void;
  hydrate: (params: {
    convexRunId?: string;
    status: ActiveRunStatus;
    startedAt: number;
    pausedAt?: number;
    pausedDurationSeconds?: number;
    pausesCount?: number;
    distanceMeters?: number;
    routePoints?: StoredRoutePoint[];
    heartRateBpm?: number;
  }) => void;
  pause: (pausedAt: number) => void;
  resume: (resumedAt: number) => void;
  addRoutePoint: (point: StoredRoutePoint) => void;
};

const MIN_ROUTE_POINT_DISTANCE_METERS = 4;

export const useActiveRunTrackingStore = create<ActiveRunTrackingState>((set, get) => ({
  status: 'idle',
  pausedDurationSeconds: 0,
  pausesCount: 0,
  distanceMeters: 0,
  routePoints: [],
  reset: () =>
    set({
      convexRunId: undefined,
      status: 'idle',
      startedAt: undefined,
      pausedAt: undefined,
      pausedDurationSeconds: 0,
      pausesCount: 0,
      distanceMeters: 0,
      routePoints: [],
      heartRateBpm: undefined,
    }),
  start: ({ convexRunId, startedAt, routePoints = [] }) =>
    set({
      convexRunId,
      status: 'active',
      startedAt,
      pausedAt: undefined,
      pausedDurationSeconds: 0,
      pausesCount: 0,
      distanceMeters: 0,
      routePoints,
      heartRateBpm: undefined,
    }),
  hydrate: (params) =>
    set({
      convexRunId: params.convexRunId,
      status: params.status,
      startedAt: params.startedAt,
      pausedAt: params.pausedAt,
      pausedDurationSeconds: params.pausedDurationSeconds ?? 0,
      pausesCount: params.pausesCount ?? 0,
      distanceMeters: params.distanceMeters ?? 0,
      routePoints: toStoredRoutePoints(params.routePoints),
      heartRateBpm: params.heartRateBpm,
    }),
  pause: (pausedAt) =>
    set((state) => ({
      status: state.status === 'active' ? 'paused' : state.status,
      pausedAt,
      pausesCount: state.status === 'active' ? state.pausesCount + 1 : state.pausesCount,
    })),
  resume: (resumedAt) =>
    set((state) => {
      if (state.status !== 'paused') {
        return state;
      }

      const pauseStartedAt = state.pausedAt ?? resumedAt;
      const pauseSeconds = Math.max(0, Math.floor((resumedAt - pauseStartedAt) / 1000));

      return {
        status: 'active',
        pausedAt: undefined,
        pausedDurationSeconds: state.pausedDurationSeconds + pauseSeconds,
      };
    }),
  addRoutePoint: (point) => {
    const state = get();

    if (state.status !== 'active') {
      return;
    }

    const previousPoint = state.routePoints.at(-1);

    if (previousPoint) {
      const segmentDistance = getDistanceMeters(previousPoint, point);

      if (segmentDistance < MIN_ROUTE_POINT_DISTANCE_METERS) {
        return;
      }

      set({
        distanceMeters: state.distanceMeters + segmentDistance,
        routePoints: [...state.routePoints, point],
      });
      return;
    }

    set({ routePoints: [point] });
  },
}));
