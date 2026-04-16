import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createWorkout = mutation({
    args: {
        userId: v.id("users"),
        bookingId: v.id("bookings"),
        date: v.string(),
        title: v.string(),
        intensity: v.number(),
        duration: v.number(),
        notes: v.optional(v.string()),
        exercises: v.array(v.object({
            name: v.string(),
            sets: v.number(),
            reps: v.number(),
            weight: v.number(),
        }))
    },
    handler: async (ctx, args) => {
        const { exercises, ...workoutData } = args;

        // Create the workout header
        const workoutId = await ctx.db.insert("workouts", workoutData);

        // Add multiple points for logging! (Gamification)
        const user = await ctx.db.get(args.userId);
        if (user) {
            await ctx.db.patch(args.userId, {
                points: (user.points || 0) + 50
            });
        }

        // Insert all exercises
        for (const ex of exercises) {
            await ctx.db.insert("exercise_logs", {
                workoutId,
                ...ex,
            });
        }

        return workoutId;
    },
});

export const getUserWorkouts = query({
    args: { userId: v.string() },
    handler: async (ctx, args) => {
        const userId = ctx.db.normalizeId("users", args.userId);
        if (!userId) return [];

        const workouts = await ctx.db
            .query("workouts")
            .withIndex("by_user", (q) => q.eq("userId", userId))
            .order("desc")
            .collect();

        return await Promise.all(
            workouts.map(async (w) => ({
                ...w,
                exercises: await ctx.db
                    .query("exercise_logs")
                    .withIndex("by_workout", (q) => q.eq("workoutId", w._id))
                    .collect()
            }))
        );
    },
});
