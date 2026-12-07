# Atelier Store

Next.js (App Router) + TypeScript + Tailwind CSS v4, with Better Auth, Drizzle ORM and Neon Postgres.

> Initial scaffold only: no store features, auth UI, payments or deployment config yet.

## Setup

```bash
npm install
cp .env.example .env.local   # fill in DATABASE_URL and BETTER_AUTH_SECRET
npm run db:generate          # create SQL migrations from src/db/schema
npm run db:migrate           # apply them to Neon
npm run dev
```

Check the database connection at `GET /api/health`.

## Structure

```
src/
  app/
    api/auth/[...all]/route.ts   Better Auth handler (/api/auth/*)
    api/health/route.ts          DB connectivity check
  db/
    index.ts                     Drizzle client (Neon HTTP driver)
    schema/                      Table definitions (auth.ts = Better Auth core tables)
  lib/
    env.ts                       Server env validation (zod)
    auth.ts                      Better Auth server config
    auth-client.ts               Better Auth React client
drizzle.config.ts                drizzle-kit config (migrations output to ./drizzle)
```

## Scripts

| Script | Purpose |
| --- | --- |
| `dev` / `build` / `start` | Next.js |
| `lint` / `typecheck` | ESLint / `tsc --noEmit` |
| `db:generate` | Generate migrations from the schema |
| `db:migrate` | Apply migrations |
| `db:push` | Push schema directly (prototyping) |
| `db:studio` | Open Drizzle Studio |
| `auth:generate` | Regenerate Better Auth tables after adding plugins |

## Notes

- `DATABASE_URL` should be Neon's **pooled** string. Set `DATABASE_URL_UNPOOLED` to the direct string if you want migrations to bypass the pooler.
- The Neon HTTP driver has no interactive transactions, so the Better Auth adapter runs with `transaction: false`. If you need transactions later, switch to `drizzle-orm/neon-serverless`.
- This Next.js version (16.5) has Cache Components on. Read `node_modules/next/dist/docs/` before writing Next.js code (see `AGENTS.md`).
