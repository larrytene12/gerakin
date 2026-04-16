import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const getActiveTrainers = query({
    handler: async (ctx) => {
        return await ctx.db
            .query("trainers")
            .filter((q) => q.eq(q.field("isActive"), true))
            .collect();
    },
});

export const seedTrainers = mutation({
    handler: async (ctx) => {
        const demoTrainers = [
            { name: "Andre Wijaya", email: "andre@gym.com", phone: "0811", specialization: ["Strength", "Bodybuilding"], bio: "Expert in strength", rating: 4.9, pricePerSession: 150000, availableDays: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab"], availableHours: { start: "06:00", end: "20:00" }, isActive: true },
            { name: "Saraswati Putri", email: "saraswati@gym.com", phone: "0812", specialization: ["Yoga", "Pilates", "Flexibility"], bio: "Holistic health", rating: 4.8, pricePerSession: 175000, availableDays: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"], availableHours: { start: "06:00", end: "20:00" }, isActive: true },
            { name: "Bima Sakti", email: "bima@gym.com", phone: "0813", specialization: ["HIIT", "CrossFit", "Cardio"], bio: "High intensity specialist", rating: 5.0, pricePerSession: 200000, availableDays: ["Sen", "Rab", "Jum"], availableHours: { start: "08:00", end: "18:00" }, isActive: true },
            { name: "Maya Lestari", email: "maya@gym.com", phone: "0814", specialization: ["Cardio", "Running", "Endurance"], bio: "Marathon runner", rating: 4.2, pricePerSession: 160000, availableDays: ["Sel", "Kam", "Sab"], availableHours: { start: "14:00", end: "21:00" }, isActive: true },
            { name: "Raka Pratama", email: "raka@gym.com", phone: "0815", specialization: ["Strength", "Powerlifting"], bio: "Powerlifting champion", rating: 4.7, pricePerSession: 190000, availableDays: ["Sen", "Sel", "Rab", "Kam", "Jum"], availableHours: { start: "06:00", end: "14:00" }, isActive: true },
            { name: "Diana Kusuma", email: "diana@gym.com", phone: "0816", specialization: ["Boxing", "Combat", "HIIT"], bio: "Combat sports", rating: 5.0, pricePerSession: 185000, availableDays: ["Sen", "Rab", "Jum", "Sab"], availableHours: { start: "10:00", end: "18:00" }, isActive: true },
        ];

        for (const t of demoTrainers) {
            const exists = await ctx.db.query("trainers").filter(q => q.eq(q.field("email"), t.email)).first();
            if (!exists) {
                await ctx.db.insert("trainers", t);
            }
        }


        // Seed demo accounts
        const accounts = [
            { name: "Rizky Zakaria", email: "rizky@gerakin.com", password: "rizky123", role: "user", fitnessGoal: "muscle_gain", fitnessLevel: "beginner", preferredTime: "morning" },
            { name: "Admin GerakIn", email: "admin@gerakin.com", password: "admin123", role: "admin", fitnessGoal: "endurance", fitnessLevel: "advanced", preferredTime: "morning" }
        ];

        for (const acc of accounts) {
            const existing = await ctx.db.query("users").withIndex("by_email", q => q.eq("email", acc.email)).first();
            if (!existing) {
                await ctx.db.insert("users", {
                    ...acc,
                    createdAt: Date.now(),
                });
            } else {
                // Pastikan password akun demo selalu sesuai dengan dokumentasi
                await ctx.db.patch(existing._id, {
                    password: acc.password,
                    role: acc.role,
                    name: acc.name
                });
            }
        }


        return { status: "success" };
    },
});
