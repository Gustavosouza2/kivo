import { paginationOptsValidator } from 'convex/server';
import { v } from 'convex/values';

import type { Id } from './_generated/dataModel';
import { type MutationCtx, mutation, query } from './_generated/server';

function getDemoRun() {
  const endedAt = Date.now();
  const movingTimeSeconds = 2535;
  const startedAt = endedAt - movingTimeSeconds * 1000;

  return {
    title: 'Morning Run',
    location: 'Central Park, NYC',
    status: 'completed',
    startedAt,
    endedAt,
    movingTimeSeconds,
    elapsedTimeSeconds: 2700,
    distanceMeters: 7500,
    avgPaceSecPerKm: 338,
    pausesCount: 2,
    achievementUnlocked: 'new_record',
    streakDays: 1,
    createdAt: startedAt,
  } as const;
}

async function insertDemoRunIfMissing(ctx: MutationCtx, userId: Id<'users'>) {
  const demoRun = getDemoRun();
  const recentRuns = await ctx.db
    .query('runs')
    .withIndex('by_userId_createdAt', (q) => q.eq('userId', userId))
    .order('desc')
    .take(20);

  const existingDemoRun = recentRuns.find(
    (run) =>
      run.title === demoRun.title &&
      run.location === demoRun.location &&
      run.status === 'completed' &&
      run.startedAt > Date.now() - 24 * 60 * 60 * 1000,
  );

  if (existingDemoRun) {
    await ctx.db.patch(existingDemoRun._id, demoRun);
    return existingDemoRun._id;
  }

  const existingRun = await ctx.db
    .query('runs')
    .withIndex('by_userId_createdAt', (q) =>
      q.eq('userId', userId).eq('createdAt', demoRun.createdAt),
    )
    .first();

  if (existingRun) {
    return existingRun._id;
  }

  return await ctx.db.insert('runs', {
    userId,
    ...demoRun,
  });
}

export const getLatestByFirebaseUid = query({
  args: {
    firebaseUid: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query('users')
      .withIndex('by_firebaseUid', (q) => q.eq('firebaseUid', args.firebaseUid))
      .first();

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
    const user = await ctx.db
      .query('users')
      .withIndex('by_firebaseUid', (q) => q.eq('firebaseUid', args.firebaseUid))
      .first();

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
    const user = await ctx.db
      .query('users')
      .withIndex('by_firebaseUid', (q) => q.eq('firebaseUid', args.firebaseUid))
      .first();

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
    createdAt: v.optional(v.number()),
    streakDays: v.optional(v.number()),
    achievementUnlocked: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query('users')
      .withIndex('by_firebaseUid', (q) => q.eq('firebaseUid', args.firebaseUid))
      .first();

    if (!user) {
      throw new Error('User not found');
    }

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
      achievementUnlocked: args.achievementUnlocked,
    });
  },
});

export const seedDemoCompletedRun = mutation({
  args: {},
  handler: async (ctx) => {
    const users = await ctx.db.query('users').collect();

    if (users.length === 0) {
      const userId = await ctx.db.insert('users', {
        email: 'demo@kivo.local',
        name: 'Demo User',
        firebaseUid: 'demo_firebase_uid',
        createdAt: Date.now(),
      });

      const runId = await insertDemoRunIfMissing(ctx, userId);

      return {
        insertedForUsers: 1,
        runIds: [runId],
      };
    }

    const runIds = [];

    for (const user of users) {
      runIds.push(await insertDemoRunIfMissing(ctx, user._id));
    }

    return {
      insertedForUsers: users.length,
      runIds,
    };
  },
});
