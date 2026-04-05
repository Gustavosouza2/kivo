import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

export default defineSchema({
  ...authTables,
  users: defineTable({
    email: v.string(),
    name: v.string(),
    image: v.optional(v.string()),
    createdAt: v.number(),
    isOnboardingComplete: v.boolean(),
  }),

  userProfiles: defineTable({
    userId: v.id("users"),
    age: v.number(),
    weightKg: v.number(),
    goalDistanceKm: v.number(),
    daysPerWeek: v.number(),
  }).index("by_userId", ["userId"]),

  runs: defineTable({
    userId: v.id("users"),
    status: v.string(),
    startedAt: v.number(),
    endedAt: v.optional(v.number()),
    totalDistanceMeters: v.optional(v.number()),
    totalMovingTime: v.optional(v.number()),
    avgPace: v.optional(v.number()),
  }).index("by_userId", ["userId"]),

  achievements: defineTable({
    userId: v.id("users"),
    type: v.string(),
    createdAt: v.number(),
  }).index("by_userId", ["userId"]),
});
