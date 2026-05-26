import { paginationOptsValidator } from 'convex/server';
import { v } from 'convex/values';

import type { Id } from './_generated/dataModel';
import { type MutationCtx, mutation, query } from './_generated/server';

const demoRun = {
  title: 'Morning Run',
  location: 'Central Park, NYC',
  status: 'completed',
  startedAt: 1748200000000,
  endedAt: 1748202535000,
  movingTimeSeconds: 2535,
  elapsedTimeSeconds: 2700,
  distanceMeters: 7500,
  avgPaceSecPerKm: 338,
  pausesCount: 2,
  achievementUnlocked: 'new_record',
  streakDays: 5,
  createdAt: 1748200000000,
} as const;

async function insertDemoRunIfMissing(ctx: MutationCtx, userId: Id<'users'>) {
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

export const createCompletedForFirebaseUid = mutation({
  args: {
    firebaseUid: v.string(),
    title: v.string(),
    location: v.string(),
    startedAt: v.number(),
    endedAt: v.number(),
    movingTimeSeconds: v.number(),
    elapsedTimeSeconds: v.number(),
    distanceMeters: v.number(),
    avgPaceSecPerKm: v.number(),
    pausesCount: v.number(),
    achievementUnlocked: v.optional(v.string()),
    streakDays: v.optional(v.number()),
    createdAt: v.optional(v.number()),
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
      location: args.location,
      status: 'completed',
      startedAt: args.startedAt,
      endedAt: args.endedAt,
      movingTimeSeconds: args.movingTimeSeconds,
      elapsedTimeSeconds: args.elapsedTimeSeconds,
      distanceMeters: args.distanceMeters,
      avgPaceSecPerKm: args.avgPaceSecPerKm,
      pausesCount: args.pausesCount,
      achievementUnlocked: args.achievementUnlocked,
      streakDays: args.streakDays,
      createdAt: args.createdAt ?? Date.now(),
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
