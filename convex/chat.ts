import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const sendMessage = mutation({
    args: {
        senderId: v.string(),
        receiverId: v.string(),
        text: v.string(),
        bookingId: v.optional(v.id("bookings")),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("messages", {
            ...args,
            createdAt: Date.now(),
        });
    },
});

export const getMessages = query({
    args: { userId: v.string(), otherId: v.string() },
    handler: async (ctx, args) => {
        const msgs = await ctx.db
            .query("messages")
            .filter((q) =>
                q.or(
                    q.and(
                        q.eq(q.field("senderId"), args.userId),
                        q.eq(q.field("receiverId"), args.otherId)
                    ),
                    q.and(
                        q.eq(q.field("senderId"), args.otherId),
                        q.eq(q.field("receiverId"), args.userId)
                    )
                )
            )
            .order("desc")
            .take(50);
        return msgs.reverse();
    },
});

export const getConversationList = query({
    args: { userId: v.string() },
    handler: async (ctx, args) => {
        // This is a simplified version. In a real app, we'd use a more efficient index.
        const messages = await ctx.db
            .query("messages")
            .filter((q) =>
                q.or(
                    q.eq(q.field("senderId"), args.userId),
                    q.eq(q.field("receiverId"), args.userId)
                )
            )
            .order("desc")
            .collect();

        const conversations = new Map();
        for (const msg of messages) {
            const otherId = msg.senderId === args.userId ? msg.receiverId : msg.senderId;
            if (!conversations.has(otherId)) {
                conversations.set(otherId, msg);
            }
        }
        return Array.from(conversations.entries());
    },
});
