@AGENTS.md

# FinPulse SaaS — Development & Architectural Guidelines

## Overview
FinPulse SaaS is an enterprise multi-tenant FinTech analytics and multiplayer workspace platform built on Next.js 16 (App Router), React 19, Neon PostgreSQL (serverless HTTP driver), Drizzle ORM, Clerk authentication, and Tailwind CSS v4.

---

## 🛠️ Key Commands

```bash
# Development
npm run dev                  # Start local development server
npm run build                # Production build
npm run lint                 # Run ESLint

# Database (Drizzle Kit)
npx drizzle-kit push         # Push schema changes to Neon PostgreSQL
npx drizzle-kit studio       # Open Drizzle Studio visual browser
npx drizzle-kit generate     # Generate SQL migration files
```

---

## 🏛️ Architecture & Conventions

### 1. Next.js 16 & React 19 Rules
- **Async Dynamic APIs**: Functions like `headers()`, `cookies()`, and route `params` are asynchronous and must be awaited (`const headerPayload = await headers();`, `const { tenant } = await params;`).
- **Parallel Routes**: Dashboard utilizes `@analytics` and `@workspace` slots alongside `children` in `app/dashboard/layout.tsx`. Each slot must have a dedicated `loading.tsx` for independent Suspense streaming.
- **Server Actions**: Defined in `lib/actions.ts` with `'use server'`. Always trigger cache invalidation with `revalidatePath("/dashboard")` after database mutations.

### 2. Database & ORM (Neon + Drizzle)
- **Connection**: Uses `@neondatabase/serverless` and `drizzle-orm/neon-http` in `db/drizzle.ts` for zero-cold-start serverless queries.
- **Schema**: Defined in `db/schema.ts`. Relational hierarchy is `users` ➔ `portfolios` ➔ `assets` with foreign key constraints (`onDelete: "cascade"`).
- **Environment**: Database URL is loaded from `process.env.DATABASE_URL`.

### 3. Authentication & Webhooks (Clerk + Svix)
- **Edge Middleware**: `middleware.ts` uses `clerkMiddleware` and `createRouteMatcher(['/dashboard(.*)'])` to secure dashboard routes while keeping public landing and webhook endpoints open.
- **Webhooks**: Located at `app/api/webhooks/clerk/route.ts`. Verified using `svix.Webhook(process.env.CLERK_WEBHOOK_SECRET)`. Successfully verified `user.created` payloads are inserted into the `users` table.

### 4. Styling (Tailwind CSS v4)
- PostCSS 4 pipeline with `@import "tailwindcss";` in `app/globals.css`.
- Dark/Light mode handled via `next-themes` with `attribute="class"`.
- Utility merger: Use `cn(...)` from `lib/utils.ts` (`clsx` + `tailwind-merge`).

### 5. Multi-Tenancy
- Dynamic tenant routes live under `app/[tenant]/page.tsx`.
- Tenant branding configurations are centralized in `lib/tenantConfig.ts`.
