import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    authId: v.string(),
    createdAt: v.number(),
  }).index("by_authId", ["authId"]),

  userProfiles: defineTable({
    userId: v.id("users"),
    name: v.string(),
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
