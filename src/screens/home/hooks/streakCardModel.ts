import type { StreakDay } from "@/components/ui/streak-card";

type WeekdayId =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

type WeekdayDefinition = {
  id: WeekdayId;
  label: "S" | "T" | "Q" | "Q" | "S" | "S" | "D";
};

export type StreakRun = {
  createdAt?: number;
  startedAt: number;
};

const WEEKDAYS: WeekdayDefinition[] = [
  { id: "monday", label: "S" },
  { id: "tuesday", label: "T" },
  { id: "wednesday", label: "Q" },
  { id: "thursday", label: "Q" },
  { id: "friday", label: "S" },
  { id: "saturday", label: "S" },
  { id: "sunday", label: "D" },
];

export const MAX_WEEKLY_DAYS = 7;

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export function getCurrentWeekRange(today = new Date()) {
  const weekStart = new Date(today);
  const day = weekStart.getDay();
  const daysSinceMonday = (day + 6) % 7;

  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - daysSinceMonday);

  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + MAX_WEEKLY_DAYS);

  return {
    weekStart,
    weekEnd,
  };
}

function getLocalDayKey(timestamp: number) {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getRunTimestampForWeek(
  run: StreakRun,
  weekStartMs: number,
  weekEndMs: number,
  nowMs: number,
) {
  if (run.startedAt > nowMs) {
    return null;
  }

  const timestamps = [run.startedAt, run.createdAt];

  return (
    timestamps.find(
      (timestamp) =>
        typeof timestamp === "number" &&
        timestamp >= weekStartMs &&
        timestamp < weekEndMs &&
        timestamp <= nowMs,
    ) ?? null
  );
}

export function buildStreakDays({
  runs,
  today = new Date(),
  weekStart = getCurrentWeekRange(today).weekStart,
}: {
  runs: StreakRun[];
  today?: Date;
  weekStart?: Date;
}) {
  const weekStartMs = weekStart.getTime();
  const weekEndMs = weekStartMs + MAX_WEEKLY_DAYS * ONE_DAY_MS;
  const nowMs = today.getTime();
  const todayKey = getLocalDayKey(nowMs);
  const completedDayKeys = new Set<string>();

  for (const run of runs) {
    const timestamp = getRunTimestampForWeek(
      run,
      weekStartMs,
      weekEndMs,
      nowMs,
    );

    if (timestamp !== null) {
      completedDayKeys.add(getLocalDayKey(timestamp));
    }
  }

  const days: StreakDay[] = WEEKDAYS.map((weekday, index) => {
    const dayDate = new Date(weekStart);
    dayDate.setDate(weekStart.getDate() + index);

    const dayKey = getLocalDayKey(dayDate.getTime());
    const isCompleted = completedDayKeys.has(dayKey);
    const isToday = dayKey === todayKey;

    return {
      ...weekday,
      status: isCompleted ? "completed" : isToday ? "active" : "pending",
    };
  });

  return {
    days,
    completedDaysCount: completedDayKeys.size,
  };
}
