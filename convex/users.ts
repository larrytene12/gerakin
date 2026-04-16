import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const login = mutation({
    args: { email: v.string(), password: v.string() },
    handler: async (ctx, args) => {
        const user = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", args.email))
            .first();

        if (!user) {
            return { status: "error", message: "User tidak ditemukan" };
        }

        if (user.password !== args.password) {
            return { status: "error", message: "Password salah" };
        }

        return { status: "success", user };
    },
});

export const register = mutation({
    args: {
        name: v.string(),
        email: v.string(),
        password: v.string(),
        fitnessGoal: v.string(),
        fitnessLevel: v.string(),
    },
    handler: async (ctx, args) => {
        const existing = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", args.email))
            .first();

        if (existing) {
            return { status: "error", message: "Email sudah terdaftar" };
        }

        const userId = await ctx.db.insert("users", {
            name: args.name,
            email: args.email,
            password: args.password,
            role: "user",
            fitnessGoal: args.fitnessGoal,
            fitnessLevel: args.fitnessLevel,
            preferredTime: "morning",
            points: 100, // Welcome points!
            createdAt: Date.now(),
        });

        const user = await ctx.db.get(userId);
        return { status: "success", user };
    },
});

export const updateProfil = mutation({
    args: {
        userId: v.id("users"),
        name: v.string(),
        phone: v.optional(v.string()),
        fitnessGoal: v.string(),
        fitnessLevel: v.string(),
        preferredTime: v.string(),
    },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.userId, {
            name: args.name,
            phone: args.phone,
            fitnessGoal: args.fitnessGoal,
            fitnessLevel: args.fitnessLevel,
            preferredTime: args.preferredTime,
        });
        return await ctx.db.get(args.userId);
    },
});

export const getUserById = query({
    args: { id: v.string() },
    handler: async (ctx, args) => {
        const id = ctx.db.normalizeId("users", args.id);
        if (!id) return null;
        return await ctx.db.get(id);
    },
});

export const getAllUsers = query({
    handler: async (ctx) => {
        return await ctx.db.query("users").order("desc").collect();
    },
});
