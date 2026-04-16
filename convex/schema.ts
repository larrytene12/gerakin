import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Tabel Users (member/klien)
  users: defineTable({
    name: v.string(),
    email: v.string(),
    password: v.optional(v.string()),
    role: v.optional(v.string()),
    phone: v.optional(v.string()),
    fitnessGoal: v.optional(v.string()),
    fitnessLevel: v.optional(v.string()),
    preferredTime: v.optional(v.string()),
    points: v.optional(v.number()),   // Points for gamification
    clerkId: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_email", ["email"]),

  // Tabel Trainers
  trainers: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    specialization: v.array(v.string()),
    bio: v.string(),
    rating: v.number(),
    pricePerSession: v.number(),
    availableDays: v.array(v.string()),
    availableHours: v.object({
      start: v.string(),
      end: v.string(),
    }),
    photoUrl: v.optional(v.string()),
    isActive: v.boolean(),
  }),

  // Tabel Bookings
  bookings: defineTable({
    userId: v.id("users"),
    trainerId: v.id("trainers"),
    date: v.string(),
    timeSlot: v.string(),
    duration: v.number(),
    sessionType: v.string(),
    status: v.string(),
    notes: v.optional(v.string()),
    price: v.number(),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_trainer", ["trainerId"])
    .index("by_date", ["date"]),

  // --- NEW ELITE FEATURES TABLES ---

  // Real-time Messages
  messages: defineTable({
    senderId: v.string(), // userId or trainerId
    receiverId: v.string(),
    text: v.string(),
    bookingId: v.optional(v.id("bookings")),
    createdAt: v.number(),
  }).index("by_receiver", ["receiverId"]),

  // Workout History & Logger
  workouts: defineTable({
    userId: v.id("users"),
    bookingId: v.id("bookings"),
    date: v.string(),
    title: v.string(), // e.g. "Upper Body Power"
    intensity: v.number(), // 1-10
    duration: v.number(),
    notes: v.optional(v.string()),
  }).index("by_user", ["userId"]),

  // Detailed Exercise Logs
  exercise_logs: defineTable({
    workoutId: v.id("workouts"),
    name: v.string(), // e.g. "Bench Press"
    sets: v.number(),
    reps: v.number(),
    weight: v.number(), // in kg
  }).index("by_workout", ["workoutId"]),

  // Notification System
  notifications: defineTable({
    userId: v.id("users"),
    title: v.string(),
    description: v.string(),
    type: v.string(), // 'booking', 'message', 'achievement', 'ai'
    isRead: v.boolean(),
    createdAt: v.number(),
  }).index("by_user", ["userId"]),

  // AI Generated Insights
  ai_insights: defineTable({
    userId: v.id("users"),
    category: v.string(), // 'consistency', 'strength', 'recovery'
    title: v.string(),
    content: v.string(),
    severity: v.string(), // 'info', 'warning', 'positive'
    createdAt: v.number(),
  }).index("by_user", ["userId"]),
});
