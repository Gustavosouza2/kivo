import type { MutationCtx, QueryCtx } from './_generated/server';

type ConvexCtx = MutationCtx | QueryCtx;

export async function getUserByFirebaseUid(ctx: ConvexCtx, firebaseUid: string) {
  return await ctx.db
    .query('users')
    .withIndex('by_firebaseUid', (q) => q.eq('firebaseUid', firebaseUid))
    .first();
}
