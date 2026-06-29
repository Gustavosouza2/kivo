import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.string(),
    createdAt: v.number(),
    firebaseUid: v.string(),
  }).index('by_firebaseUid', ['firebaseUid']),

  userProfiles: defineTable({
    userId: v.id('users'),
    age: v.number(),
    heightCm: v.number(),
    weightKg: v.number(),
    goalDistanceKm: v.number(),
    daysPerWeek: v.number(),
  }).index('by_userId', ['userId']),

  runs: defineTable({
    userId: v.id('users'),
    title: v.optional(v.string()),
    location: v.optional(v.string()),
    status: v.string(),
    startedAt: v.number(),
    endedAt: v.optional(v.number()),
    movingTimeSeconds: v.optional(v.number()),
    elapsedTimeSeconds: v.optional(v.number()),
    distanceMeters: v.optional(v.number()),
    avgPaceSecPerKm: v.optional(v.number()),
    pausesCount: v.optional(v.number()),
    pausedAt: v.optional(v.number()),
    pausedDurationSeconds: v.optional(v.number()),
    calories: v.optional(v.number()),
    steps: v.optional(v.number()),
    heartRateBpm: v.optional(v.number()),
    routePoints: v.optional(
      v.array(
        v.object({
          latitude: v.number(),
          longitude: v.number(),
          timestamp: v.optional(v.number()),
        }),
      ),
    ),
    achievementUnlocked: v.optional(v.string()),
    streakDays: v.optional(v.number()),
    createdAt: v.optional(v.number()),
    totalDistanceMeters: v.optional(v.number()),
    totalMovingTime: v.optional(v.number()),
    avgPace: v.optional(v.number()),
  })
    .index('by_userId', ['userId'])
    .index('by_userId_createdAt', ['userId', 'createdAt'])
    .index('by_userId_status_createdAt', ['userId', 'status', 'createdAt'])
    .index('by_userId_status_startedAt', ['userId', 'status', 'startedAt']),

  achievements: defineTable({
    userId: v.id('users'),
    type: v.string(),
    createdAt: v.number(),
  }).index('by_userId', ['userId']),
});
