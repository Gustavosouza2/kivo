import { paginationOptsValidator } from 'convex/server';
import { v } from 'convex/values';

import { mutation, query } from './_generated/server';
import { getUserByFirebaseUid } from './usersHelpers';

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
    const user = await getUserByFirebaseUid(ctx, args.firebaseUid);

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
