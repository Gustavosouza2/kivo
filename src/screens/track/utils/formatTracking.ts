export function formatDistanceKm(distanceMeters = 0) {
  return (distanceMeters / 1000).toFixed(2);
}

export function formatDuration(totalSeconds = 0) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatPace(secondsPerKm?: number | null) {
  if (!secondsPerKm || !Number.isFinite(secondsPerKm) || secondsPerKm <= 0) {
    return '--';
  }

  const minutes = Math.floor(secondsPerKm / 60);
  const seconds = Math.round(secondsPerKm % 60);

  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function formatSteps(steps = 0) {
  return `${Math.max(0, Math.round(steps)).toLocaleString('pt-BR')} passos`;
}

export function formatHeartRate(heartRateBpm?: number | null) {
  if (!heartRateBpm || !Number.isFinite(heartRateBpm)) {
    return '-- bpm';
  }

  return `${Math.round(heartRateBpm)} bpm`;
}

export function formatCalories(calories = 0) {
  return `${Math.max(0, Math.round(calories))} kcal`;
}
