import { query } from "./_generated/server";
import { v } from "convex/values";

export const getPerformanceStats = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const userId = ctx.db.normalizeId("users", args.userId);
    if (!userId) return {
      totalVolume: 0, averageIntensity: 0, totalWorkouts: 0,
      monthlyProgress: [
        { month: "Jan", volume: 1200, workouts: 4 },
        { month: "Feb", volume: 1800, workouts: 6 },
        { month: "Mar", volume: 2400, workouts: 8 },
        { month: "Apr", volume: 0, workouts: 0 },
      ],
      recentInsights: []
    };

    const workouts = await ctx.db
      .query("workouts")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const workoutLogs = await Promise.all(
      workouts.map(async (w) => {
        const exercises = await ctx.db
          .query("exercise_logs")
          .withIndex("by_workout", (q) => q.eq("workoutId", w._id))
          .collect();
        return { ...w, exercises };
      })
    );

    // Aggregate stats
    const totalVolume = workoutLogs.reduce((acc, w) => {
      return acc + w.exercises.reduce((exAcc, ex) => exAcc + (ex.sets * ex.reps * ex.weight), 0);
    }, 0);

    const averageIntensity = workoutLogs.length > 0 
      ? workoutLogs.reduce((acc, w) => acc + w.intensity, 0) / workoutLogs.length 
      : 0;

    // Monthly data for charts
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov", "Des"];
    const grouped = workoutLogs.reduce((acc, w) => {
      const date = new Date(w.date);
      const mIdx = date.getMonth();
      const mName = monthNames[mIdx];
      
      if (!acc[mName]) acc[mName] = { volume: 0, workouts: 0 };
      
      const v = w.exercises.reduce((exAcc, ex) => exAcc + (ex.sets * ex.reps * ex.weight), 0);
      acc[mName].volume += v;
      acc[mName].workouts += 1;
      return acc;
    }, {});

    // Last 4 months based on current date
    const currentMonth = new Date().getMonth();
    const monthlyProgress = [];
    for (let i = 3; i >= 0; i--) {
        const idx = (currentMonth - i + 12) % 12;
        const name = monthNames[idx];
        monthlyProgress.push({
            month: name,
            volume: (grouped[name]?.volume || 0) / 1000,
            workouts: grouped[name]?.workouts || 0
        });
    }

    return {
      totalVolume,
      averageIntensity,
      totalWorkouts: workouts.length,
      monthlyProgress,
      recentInsights: await ctx.db
        .query("ai_insights")
        .withIndex("by_user", (q) => q.eq("userId", userId))
        .order("desc")
        .take(3)
    };
  },
});
