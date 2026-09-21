<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent Guidelines for FinPulse SaaS

## Critical Constraints & Patterns
- **Next.js Version**: Next.js 16 / React 19. All runtime dynamic APIs (`headers()`, `cookies()`, `params`) return Promises and must be awaited.
- **Tailwind CSS Version**: Tailwind CSS v4 is used (`@import "tailwindcss";` in `app/globals.css`). Do not assume `tailwind.config.js` exists.
- **Database Access**: Always use `db` from `@/db/drizzle`. Do not instantiate direct PG connection pools; use the serverless Neon HTTP driver.
- **Mutations**: Perform data modifications via Server Actions in `lib/actions.ts` with `'use server'` and `revalidatePath`.
- **Parallel Routes**: Do not remove `@analytics` or `@workspace` slots or their corresponding `loading.tsx` fallbacks without adjusting `app/dashboard/layout.tsx`.
