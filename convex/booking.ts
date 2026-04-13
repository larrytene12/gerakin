import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// GET semua booking milik user
export const getMyBookings = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const bookings = await ctx.db
      .query("bookings")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .order("desc")
      .collect();

    return await Promise.all(
      bookings.map(async (b) => ({
        ...b,
        trainer: await ctx.db.get(b.trainerId),
      }))
    );
  },
});


// Buat booking baru
export const createBooking = mutation({
  args: {
    userId: v.id("users"),
    trainerId: v.id("trainers"),
    date: v.string(),
    timeSlot: v.string(),
    duration: v.number(),
    sessionType: v.string(),
    notes: v.optional(v.string()),
    price: v.number(),
  },
  handler: async (ctx, args) => {
    // Cek konflik jadwal
    const conflict = await ctx.db
      .query("bookings")
      .withIndex("by_date", (q) => q.eq("date", args.date))
      .filter((q) =>
        q.and(
          q.eq(q.field("trainerId"), args.trainerId),
          q.eq(q.field("timeSlot"), args.timeSlot),
          q.neq(q.field("status"), "cancelled")
        )
      )
      .first();

    if (conflict) throw new Error("Jadwal sudah terisi!");

    return await ctx.db.insert("bookings", {
      ...args,
      status: "pending",
      createdAt: Date.now(),
    });
  },
});

// Update status booking
export const updateBookingStatus = mutation({
  args: {
    bookingId: v.id("bookings"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.bookingId, { status: args.status });
  },
});

// GET list semua booking untuk panel admin
export const getAllBookings = query({
  handler: async (ctx) => {
    const bookings = await ctx.db.query("bookings").order("desc").collect();
    return await Promise.all(
      bookings.map(async (b) => ({
        ...b,
        trainer: await ctx.db.get(b.trainerId),
        user: await ctx.db.get(b.userId),
      }))
    );
  },
});

export const getUpcomingBooking = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const now = new Date().toISOString().split("T")[0];
    const booking = await ctx.db
      .query("bookings")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .filter((q) => q.and(
        q.gte(q.field("date"), now),
        q.neq(q.field("status"), "cancelled")
      ))
      .first();

    if (!booking) return null;

    return {
      ...booking,
      trainer: await ctx.db.get(booking.trainerId),
    };
  },
});

