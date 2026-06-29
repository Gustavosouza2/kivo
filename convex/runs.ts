import { paginationOptsValidator } from 'convex/server';
import { v } from 'convex/values';

import type { Id } from './_generated/dataModel';
import { mutation, query } from './_generated/server';
import type { MutationCtx, QueryCtx } from './_generated/server';
import { getUserByFirebaseUid } from './usersHelpers';

const routePointValidator = v.object({
  latitude: v.number(),
  longitude: v.number(),
  timestamp: v.optional(v.number()),
});

const MAX_PERSISTED_ROUTE_POINTS = 2000;

async function findActiveRunForUser(ctx: QueryCtx | MutationCtx, userId: Id<'users'>) {
  const activeRun = await ctx.db
    .query('runs')
    .withIndex('by_userId_status_startedAt', (q) =>
      q.eq('userId', userId).eq('status', 'active'),
    )
    .order('desc')
    .first();

  if (activeRun) {
    return activeRun;
  }

  return await ctx.db
    .query('runs')
    .withIndex('by_userId_status_startedAt', (q) =>
      q.eq('userId', userId).eq('status', 'paused'),
    )
    .order('desc')
    .first();
}

function downsampleRoutePoints<T>(routePoints: T[]) {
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

export const getLatestByFirebaseUid = query({
  args: {
    firebaseUid: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await getUserByFirebaseUid(ctx, args.firebaseUid);

    if (!user) {
      return null;
    }

    const runs = await ctx.db
      .query('runs')
      .withIndex('by_userId_createdAt', (q) => q.eq('userId', user._id))
      .order('desc')
      .take(10);

    return runs.find((run) => run.status === 'completed') ?? null;
  },
});

export const listCompletedByFirebaseUid = query({
  args: {
    firebaseUid: v.string(),
    paginationOpts: paginationOptsValidator,
  },
  handler: async (ctx, args) => {
    const user = await getUserByFirebaseUid(ctx, args.firebaseUid);

    if (!user) {
      return {
        page: [],
        isDone: true,
        continueCursor: '',
      };
    }

    return await ctx.db
      .query('runs')
      .withIndex('by_userId_status_createdAt', (q) =>
        q.eq('userId', user._id).eq('status', 'completed'),
      )
      .order('desc')
      .paginate(args.paginationOpts);
  },
});

export const listCompletedInWeekByFirebaseUid = query({
  args: {
    firebaseUid: v.string(),
    weekStart: v.number(),
    weekEnd: v.number(),
    now: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await getUserByFirebaseUid(ctx, args.firebaseUid);

    if (!user) {
      return [];
    }

    const startedAtRuns = await ctx.db
      .query('runs')
      .withIndex('by_userId_status_startedAt', (q) =>
        q
          .eq('userId', user._id)
          .eq('status', 'completed')
          .gte('startedAt', args.weekStart)
          .lt('startedAt', args.weekEnd),
      )
      .collect();

    const createdAtRuns = await ctx.db
      .query('runs')
      .withIndex('by_userId_status_createdAt', (q) =>
        q
          .eq('userId', user._id)
          .eq('status', 'completed')
          .gte('createdAt', args.weekStart)
          .lt('createdAt', args.weekEnd),
      )
      .collect();

    const runsById = new Map([...startedAtRuns, ...createdAtRuns].map((run) => [run._id, run]));

    return [...runsById.values()].filter((run) => {
      if (run.startedAt > args.now) {
        return false;
      }

      return [run.startedAt, run.createdAt].some(
        (timestamp) =>
          typeof timestamp === 'number' &&
          timestamp >= args.weekStart &&
          timestamp < args.weekEnd &&
          timestamp <= args.now,
      );
    });
  },
});

export const getActiveByFirebaseUid = query({
  args: {
    firebaseUid: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await getUserByFirebaseUid(ctx, args.firebaseUid);

    if (!user) {
      return null;
    }

    return await findActiveRunForUser(ctx, user._id);
  },
});

export const startForFirebaseUid = mutation({
  args: {
    firebaseUid: v.string(),
    startedAt: v.number(),
    title: v.optional(v.string()),
    location: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getUserByFirebaseUid(ctx, args.firebaseUid);

    if (!user) {
      throw new Error('User not found');
    }

    const existingActiveRun = await findActiveRunForUser(ctx, user._id);

    if (existingActiveRun) {
      return existingActiveRun._id;
    }

    return await ctx.db.insert('runs', {
      userId: user._id,
      title: args.title ?? 'Run',
      location: args.location,
      status: 'active',
      startedAt: args.startedAt,
      createdAt: args.startedAt,
      pausesCount: 0,
      pausedDurationSeconds: 0,
      distanceMeters: 0,
      movingTimeSeconds: 0,
      elapsedTimeSeconds: 0,
      avgPaceSecPerKm: 0,
      calories: 0,
      steps: 0,
      routePoints: [],
    });
  },
});

export const pauseActiveForFirebaseUid = mutation({
  args: {
    firebaseUid: v.string(),
    pausedAt: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await getUserByFirebaseUid(ctx, args.firebaseUid);

    if (!user) {
      throw new Error('User not found');
    }

    const activeRun = await ctx.db
      .query('runs')
      .withIndex('by_userId_status_startedAt', (q) =>
        q.eq('userId', user._id).eq('status', 'active'),
      )
      .order('desc')
      .first();

    if (!activeRun) {
      return null;
    }

    await ctx.db.patch(activeRun._id, {
      status: 'paused',
      pausedAt: args.pausedAt,
      pausesCount: (activeRun.pausesCount ?? 0) + 1,
    });

    return activeRun._id;
  },
});

export const resumeActiveForFirebaseUid = mutation({
  args: {
    firebaseUid: v.string(),
    resumedAt: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await getUserByFirebaseUid(ctx, args.firebaseUid);

    if (!user) {
      throw new Error('User not found');
    }

    const pausedRun = await ctx.db
      .query('runs')
      .withIndex('by_userId_status_startedAt', (q) =>
        q.eq('userId', user._id).eq('status', 'paused'),
      )
      .order('desc')
      .first();

    if (!pausedRun) {
      return null;
    }

    const pauseStartedAt = pausedRun.pausedAt ?? args.resumedAt;
    const pauseSeconds = Math.max(0, Math.floor((args.resumedAt - pauseStartedAt) / 1000));

    await ctx.db.patch(pausedRun._id, {
      status: 'active',
      pausedAt: undefined,
      pausedDurationSeconds: (pausedRun.pausedDurationSeconds ?? 0) + pauseSeconds,
    });

    return pausedRun._id;
  },
});

export const finishActiveForFirebaseUid = mutation({
  args: {
    firebaseUid: v.string(),
    endedAt: v.number(),
    distanceMeters: v.number(),
    avgPaceSecPerKm: v.number(),
    movingTimeSeconds: v.number(),
    elapsedTimeSeconds: v.number(),
    pausesCount: v.number(),
    calories: v.number(),
    steps: v.number(),
    routePoints: v.array(routePointValidator),
    location: v.optional(v.string()),
    heartRateBpm: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const user = await getUserByFirebaseUid(ctx, args.firebaseUid);

    if (!user) {
      throw new Error('User not found');
    }

    const activeRun = await findActiveRunForUser(ctx, user._id);

    if (!activeRun) {
      throw new Error('Active run not found');
    }

    console.log('[TRACK_LOCATION] convex.finishActive.received', {
      hasLocation: typeof args.location === 'string' && args.location.length > 0,
      location: args.location,
      routePointsCount: args.routePoints.length,
      runId: activeRun._id,
    });

    const routePoints = downsampleRoutePoints(args.routePoints);

    await ctx.db.patch(activeRun._id, {
      status: 'completed',
      endedAt: args.endedAt,
      location: args.location ?? activeRun.location,
      distanceMeters: args.distanceMeters,
      avgPaceSecPerKm: args.avgPaceSecPerKm,
      movingTimeSeconds: args.movingTimeSeconds,
      elapsedTimeSeconds: args.elapsedTimeSeconds,
      pausesCount: args.pausesCount,
      calories: args.calories,
      steps: args.steps,
      heartRateBpm: args.heartRateBpm,
      routePoints,
      pausedAt: undefined,
      createdAt: activeRun.createdAt ?? activeRun.startedAt,
    });

    return activeRun._id;
  },
});

export const createCompletedForFirebaseUid = mutation({
  args: {
    title: v.string(),
    endedAt: v.number(),
    location: v.string(),
    startedAt: v.number(),
    pausesCount: v.number(),
    firebaseUid: v.string(),
    distanceMeters: v.number(),
    avgPaceSecPerKm: v.number(),
    movingTimeSeconds: v.number(),
    elapsedTimeSeconds: v.number(),
    calories: v.optional(v.number()),
    steps: v.optional(v.number()),
    heartRateBpm: v.optional(v.number()),
    routePoints: v.optional(v.array(routePointValidator)),
    createdAt: v.optional(v.number()),
    streakDays: v.optional(v.number()),
    achievementUnlocked: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getUserByFirebaseUid(ctx, args.firebaseUid);

    if (!user) {
      throw new Error('User not found');
    }

    const routePoints = args.routePoints ? downsampleRoutePoints(args.routePoints) : undefined;

    return await ctx.db.insert('runs', {
      userId: user._id,
      title: args.title,
      status: 'completed',
      endedAt: args.endedAt,
      location: args.location,
      startedAt: args.startedAt,
      streakDays: args.streakDays,
      pausesCount: args.pausesCount,
      distanceMeters: args.distanceMeters,
      avgPaceSecPerKm: args.avgPaceSecPerKm,
      createdAt: args.createdAt ?? Date.now(),
      movingTimeSeconds: args.movingTimeSeconds,
      elapsedTimeSeconds: args.elapsedTimeSeconds,
      calories: args.calories,
      steps: args.steps,
      heartRateBpm: args.heartRateBpm,
      routePoints,
      achievementUnlocked: args.achievementUnlocked,
    });
  },
});
