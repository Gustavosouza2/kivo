import { useMutation, useQuery } from 'convex/react';
import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useFirebaseUser } from '@/hooks/useFirebaseUser';
import { useActiveRunTrackingStore } from '@/store/activeRunTracking.store';

import { api } from '../../../../convex/_generated/api';
import {
  formatCalories,
  formatDistanceKm,
  formatDuration,
  formatHeartRate,
  formatPace,
  formatSteps,
} from '../utils/formatTracking';
import { resolveCurrentLocation } from '../utils/resolveCurrentLocation';
import { downsampleRoutePoints, toStoredRoutePoints } from '../utils/routePoints';
import { useCurrentTime } from './useCurrentTime';
import { useRunLocationTracking } from './useRunLocationTracking';

type GpsStatus = 'tracking' | 'searching' | 'paused' | 'off';

export function useActiveRunTracking() {
  const firebaseUser = useFirebaseUser();
  const firebaseUid = firebaseUser?.uid;
  const isSignedIn = firebaseUid !== undefined;

  const activeRun = useQuery(
    api.runs.getActiveByFirebaseUid,
    firebaseUid ? { firebaseUid } : 'skip',
  );
  const profile = useQuery(
    api.userProfiles.getByFirebaseUid,
    firebaseUid ? { firebaseUid } : 'skip',
  );

  const startRunMutation = useMutation(api.runs.startForFirebaseUid);
  const pauseRunMutation = useMutation(api.runs.pauseActiveForFirebaseUid);
  const resumeRunMutation = useMutation(api.runs.resumeActiveForFirebaseUid);
  const finishRunMutation = useMutation(api.runs.finishActiveForFirebaseUid);

  const currentTime = useCurrentTime();
  const hydratedRunIdRef = useRef<string | null>(null);
  const status = useActiveRunTrackingStore((state) => state.status);
  const startedAt = useActiveRunTrackingStore((state) => state.startedAt);
  const pausedAt = useActiveRunTrackingStore((state) => state.pausedAt);
  const pausedDurationSeconds = useActiveRunTrackingStore((state) => state.pausedDurationSeconds);
  const pausesCount = useActiveRunTrackingStore((state) => state.pausesCount);
  const distanceMeters = useActiveRunTrackingStore((state) => state.distanceMeters);
  const routePoints = useActiveRunTrackingStore((state) => state.routePoints);
  const heartRateBpm = useActiveRunTrackingStore((state) => state.heartRateBpm);
  const hydrateStore = useActiveRunTrackingStore((state) => state.hydrate);
  const startStore = useActiveRunTrackingStore((state) => state.start);
  const pauseStore = useActiveRunTrackingStore((state) => state.pause);
  const resumeStore = useActiveRunTrackingStore((state) => state.resume);
  const resetStore = useActiveRunTrackingStore((state) => state.reset);
  const addRoutePoint = useActiveRunTrackingStore((state) => state.addRoutePoint);
  const [isFinishing, setIsFinishing] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const { currentPosition, locationError, locationLabel, locationPermission } = useRunLocationTracking({
    enabled: status === 'active',
  });

  useEffect(() => {
    if (!activeRun || hydratedRunIdRef.current === activeRun._id || !isTrackableRun(activeRun.status)) {
      return;
    }

    hydratedRunIdRef.current = activeRun._id;
    hydrateStore({
      convexRunId: activeRun._id,
      status: activeRun.status,
      startedAt: activeRun.startedAt,
      pausedAt: activeRun.pausedAt,
      pausedDurationSeconds: activeRun.pausedDurationSeconds,
      pausesCount: activeRun.pausesCount,
      distanceMeters: activeRun.distanceMeters,
      routePoints: toStoredRoutePoints(activeRun.routePoints),
      heartRateBpm: activeRun.heartRateBpm,
    });
  }, [activeRun, hydrateStore]);

  useEffect(() => {
    if (status !== 'active' || !currentPosition) {
      return;
    }

    addRoutePoint(currentPosition);
  }, [addRoutePoint, currentPosition, status]);

  const movingTimeSeconds = getMovingTimeSeconds({
    now: currentTime,
    startedAt,
    pausedAt,
    pausedDurationSeconds,
    status,
  });
  const elapsedTimeSeconds = startedAt ? Math.max(0, Math.floor((currentTime - startedAt) / 1000)) : 0;
  const avgPaceSecPerKm = distanceMeters > 0 ? movingTimeSeconds / (distanceMeters / 1000) : null;
  const steps = estimateSteps(distanceMeters, profile?.heightCm);
  const calories = estimateCalories(distanceMeters, profile?.weightKg);

  const gpsStatus = useMemo<GpsStatus>(() => {
    if (status === 'paused') {
      return 'paused';
    }

    if (locationPermission === 'denied' || locationError) {
      return 'off';
    }

    if (status === 'active' && currentPosition) {
      return 'tracking';
    }

    return 'searching';
  }, [currentPosition, locationError, locationPermission, status]);

  const startRun = useCallback(async () => {
    if (!firebaseUid || status !== 'idle') {
      return;
    }

    setActionError(null);

    try {
      const startedAt = Date.now();
      const locationSnapshot = locationLabel
        ? { locationLabel, position: currentPosition ?? undefined }
        : await resolveCurrentLocation('start.syncLocation');
      const startPosition = currentPosition ?? locationSnapshot.position;
      const routePoints = startPosition ? [startPosition] : [];
      const location = locationLabel ?? locationSnapshot.locationLabel;

      debugTrackLocation('start.mutation.payload', {
        currentPosition: startPosition,
        location,
      });

      const runId = await startRunMutation({
        firebaseUid,
        location,
        startedAt,
        title: 'Run',
      });

      hydratedRunIdRef.current = runId;
      startStore({ convexRunId: runId, startedAt, routePoints });
    } catch (error) {
      setActionError(error instanceof Error ? error.message : 'Falha ao iniciar a corrida');
    }
  }, [currentPosition, firebaseUid, locationLabel, startRunMutation, startStore, status]);

  const pauseRun = useCallback(async () => {
    if (!firebaseUid || status !== 'active') {
      return;
    }

    setActionError(null);
    const pausedAt = Date.now();
    pauseStore(pausedAt);

    try {
      await pauseRunMutation({ firebaseUid, pausedAt });
    } catch (error) {
      resumeStore(Date.now());
      setActionError(error instanceof Error ? error.message : 'Falha ao pausar a corrida');
    }
  }, [firebaseUid, pauseRunMutation, pauseStore, resumeStore, status]);

  const resumeRun = useCallback(async () => {
    if (!firebaseUid || status !== 'paused') {
      return;
    }

    setActionError(null);
    const resumedAt = Date.now();
    resumeStore(resumedAt);

    try {
      await resumeRunMutation({ firebaseUid, resumedAt });
    } catch (error) {
      pauseStore(Date.now());
      setActionError(error instanceof Error ? error.message : 'Falha ao retomar a corrida');
    }
  }, [firebaseUid, pauseStore, resumeRunMutation, resumeStore, status]);

  const finishRun = useCallback(async () => {
    if (!firebaseUid || status === 'idle' || isFinishing) {
      return;
    }

    setIsFinishing(true);
    setActionError(null);

    try {
      const endedAt = Date.now();
      const locationSnapshot =
        locationLabel || activeRun?.location
          ? { locationLabel: locationLabel ?? activeRun?.location, position: currentPosition ?? undefined }
          : await resolveCurrentLocation('finish.syncLocation');
      const location = locationLabel ?? activeRun?.location ?? locationSnapshot.locationLabel;
      const fallbackPosition = currentPosition ?? locationSnapshot.position;
      const finalRoutePoints =
        routePoints.length > 0 ? routePoints : fallbackPosition ? [fallbackPosition] : routePoints;
      const persistedRoutePoints = downsampleRoutePoints(finalRoutePoints);

      debugTrackLocation('finish.mutation.payload', {
        activeRunLocation: activeRun?.location,
        distanceMeters: Math.round(distanceMeters),
        fallbackPosition,
        finalRoutePointsCount: finalRoutePoints.length,
        persistedRoutePointsCount: persistedRoutePoints.length,
        location,
        locationLabel,
        routePointsCount: routePoints.length,
      });

      await finishRunMutation({
        firebaseUid,
        endedAt,
        distanceMeters: Math.round(distanceMeters),
        avgPaceSecPerKm: Math.round(avgPaceSecPerKm ?? 0),
        movingTimeSeconds,
        elapsedTimeSeconds,
        pausesCount,
        calories: Math.round(calories),
        steps,
        routePoints: persistedRoutePoints,
        heartRateBpm,
        location,
      });

      resetStore();
      hydratedRunIdRef.current = null;
      router.replace('/home');
    } catch (error) {
      setActionError(error instanceof Error ? error.message : 'Falha ao finalizar a corrida');
    } finally {
      setIsFinishing(false);
    }
  }, [
    avgPaceSecPerKm,
    calories,
    distanceMeters,
    elapsedTimeSeconds,
    isFinishing,
    firebaseUid,
    finishRunMutation,
    heartRateBpm,
    currentPosition,
    activeRun?.location,
    locationLabel,
    movingTimeSeconds,
    pausesCount,
    resetStore,
    routePoints,
    status,
    steps,
  ]);

  return {
    activeRun,
    isLoading: isSignedIn && activeRun === undefined,
    actionError,
    currentPosition,
    gpsStatus,
    isFinishing,
    status,
    routePoints,
    metrics: {
      distance: formatDistanceKm(distanceMeters),
      duration: formatDuration(movingTimeSeconds),
      currentPace: formatPace(avgPaceSecPerKm),
      calories: formatCalories(calories),
      steps: formatSteps(steps),
      heartRate: formatHeartRate(heartRateBpm),
    },
    startRun,
    pauseRun,
    resumeRun,
    finishRun,
  };
}

function isTrackableRun(status: string) {
  return status === 'active' || status === 'paused';
}

function estimateSteps(distanceMeters: number, heightCm?: number) {
  if (distanceMeters <= 0) {
    return 0;
  }

  const strideMeters = heightCm ? Math.max(0.45, (heightCm * 0.415) / 100) : 0.76;

  return Math.round(distanceMeters / strideMeters);
}

function estimateCalories(distanceMeters: number, weightKg?: number) {
  if (!weightKg || distanceMeters <= 0) {
    return 0;
  }

  return (distanceMeters / 1000) * weightKg * 1.036;
}

function getMovingTimeSeconds(params: {
  now: number;
  startedAt?: number;
  status: string;
  pausedAt?: number;
  pausedDurationSeconds: number;
}) {
  if (!params.startedAt) {
    return 0;
  }

  const effectiveNow = params.status === 'paused' && params.pausedAt ? params.pausedAt : params.now;

  return Math.max(0, Math.floor((effectiveNow - params.startedAt) / 1000) - params.pausedDurationSeconds);
}

function debugTrackLocation(event: string, payload: Record<string, unknown>) {
  if (!__DEV__) {
    return;
  }

  console.log(`[TRACK_LOCATION] ${event}`, payload);
}
