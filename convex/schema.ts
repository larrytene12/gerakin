import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Tabel Users (member/klien)
  users: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    fitnessGoal: v.optional(v.string()), // "weight_loss", "muscle_gain", "endurance"
    fitnessLevel: v.optional(v.string()), // "beginner", "intermediate", "advanced"
    preferredTime: v.optional(v.string()), // "morning", "afternoon", "evening"
    clerkId: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_email", ["email"]),

  // Tabel Trainers
  trainers: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    specialization: v.array(v.string()), // ["yoga","HIIT","strength"]
    bio: v.string(),
    rating: v.number(),
    pricePerSession: v.number(),
    availableDays: v.array(v.string()), // ["monday","wednesday","friday"]
    availableHours: v.object({
      start: v.string(), // "06:00"
      end: v.string(),   // "20:00"
    }),
    photoUrl: v.optional(v.string()),
    isActive: v.boolean(),
  }),

  // Tabel Bookings
  bookings: defineTable({
    userId: v.id("users"),
    trainerId: v.id("trainers"),
    date: v.string(),        // "2026-04-10"
    timeSlot: v.string(),    // "08:00"
    duration: v.number(),    // dalam menit: 60
    sessionType: v.string(), // "personal","group","online"
    status: v.string(),      // "pending","confirmed","completed","cancelled"
    notes: v.optional(v.string()),
    price: v.number(),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_trainer", ["trainerId"])
    .index("by_date", ["date"]),

  // Tabel Session History (progress tracking)
  sessionHistory: defineTable({
    bookingId: v.id("bookings"),
    userId: v.id("users"),
    trainerId: v.id("trainers"),
    completedAt: v.number(),
    feedback: v.optional(v.string()),
    rating: v.optional(v.number()),
    exercisesCompleted: v.optional(v.array(v.string())),
    caloriesBurned: v.optional(v.number()),
  }).index("by_user", ["userId"]),
});