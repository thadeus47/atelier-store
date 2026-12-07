import { sql } from "drizzle-orm";
import { connection } from "next/server";
import { db } from "@/db";

// Minimal integration check: confirms the app can reach Neon.
export async function GET() {
  await connection(); // always run at request time, never prerender
  try {
    await db.execute(sql`select 1`);
    return Response.json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("Health check failed:", error);
    return Response.json({ status: "error", database: "unreachable" }, { status: 503 });
  }
}
