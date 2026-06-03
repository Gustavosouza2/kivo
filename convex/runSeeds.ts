import type { Id } from './_generated/dataModel';
import type { MutationCtx } from './_generated/server';
import { mutation } from './_generated/server';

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

  return await ctx.db.insert('runs', {
    userId,
    ...demoRun,
  });
}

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
