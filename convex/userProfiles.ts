import { v } from 'convex/values';

import { mutation, query } from './_generated/server';

export const getByFirebaseUid = query({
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

    return await ctx.db
      .query('userProfiles')
      .withIndex('by_userId', (q) => q.eq('userId', user._id))
      .first();
  },
});

export const create = mutation({
  args: {
    firebaseUid: v.string(),
    age: v.number(),
    heightCm: v.number(),
    weightKg: v.number(),
    daysPerWeek: v.number(),
    goalDistanceKm: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query('users')
      .withIndex('by_firebaseUid', (q) => q.eq('firebaseUid', args.firebaseUid))
      .first();

    if (!user) {
      throw new Error('User not found');
    }

    await ctx.db.insert('userProfiles', {
      userId: user._id,
      age: args.age,
      heightCm: args.heightCm,
      weightKg: args.weightKg,
      daysPerWeek: args.daysPerWeek,
      goalDistanceKm: args.goalDistanceKm,
    });
  },
});

export const update = mutation({
  args: {
    firebaseUid: v.string(),
    age: v.optional(v.number()),
    weightKg: v.optional(v.number()),
    heightCm: v.optional(v.number()),
    daysPerWeek: v.optional(v.number()),
    goalDistanceKm: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query('users')
      .withIndex('by_firebaseUid', (q) => q.eq('firebaseUid', args.firebaseUid))
      .first();

    if (!user) {
      throw new Error('User not found');
    }
    const profile = await ctx.db
      .query('userProfiles')
      .withIndex('by_userId', (q) => q.eq('userId', user._id))
      .first();

    if (!profile) {
      throw new Error('Profile not found');
    }

    await ctx.db.patch(profile._id, args);
  },
});
