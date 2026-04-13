import { mutation } from "./_generated/server";

export const clearUnusedTables = mutation({
    args: {},
    handler: async (ctx) => {
        const tables = [
            "authAccounts",
            "authRateLimits",
            "authRefreshTokens",
            "authSessions",
            "authVerificationCodes",
            "authVerifiers",
            "sessionHistory"
        ];

        for (const table of tables) {
            const docs = await ctx.db.query(table as any).collect();
            console.log(`Cleaning table ${table}: ${docs.length} documents found.`);
            for (const doc of docs) {
                await ctx.db.delete(doc._id);
            }
        }
        return "Cleanup complete!";
    },
});
