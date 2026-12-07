import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { env } from "@/lib/env";

export const auth = betterAuth({
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
    // The neon-http driver does not support interactive transactions.
    transaction: false,
  }),
  emailAndPassword: {
    enabled: true,
  },
  // Must stay last so cookies set inside server actions are applied.
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
