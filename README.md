# ⚡ FinPulse SaaS

> **Enterprise Multi-Tenant FinTech & Real-Time Collaboration Hub**  
> Built with Next.js 16, React 19, Neon Serverless PostgreSQL, Drizzle ORM, Clerk, and Tailwind CSS v4.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)](https://react.dev/)
[![Neon Database](https://img.shields.io/badge/Neon-PostgreSQL-00E599?style=flat-square&logo=postgresql)](https://neon.tech/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-C5F74F?style=flat-square)](https://orm.drizzle.team/)
[![Clerk](https://img.shields.io/badge/Clerk-Authentication-6C47FF?style=flat-square&logo=clerk)](https://clerk.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS_v4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Vercel-Deployed-black?style=flat-square&logo=vercel)](https://finpulse-saas-five.vercel.app/)

🔗 **Live Production URL:** [https://finpulse-saas-five.vercel.app/](https://finpulse-saas-five.vercel.app/)

---

## 🌟 Overview

**FinPulse SaaS** is a high-performance, serverless financial platform tailored for asset managers, hedge funds, and investment teams. It features real-time asset tracking, simultaneous multiplayer document collaboration, dynamic multi-tenant client portals, and zero-overhead database synchronization.

Designed from the ground up to scale seamlessly with **$0 idle infrastructure cost**, using serverless HTTP-pooled database drivers and edge-first routing.

---

## 🚀 Key Features

- **🏢 Subdomain-Level Multi-Tenancy & Edge Rewrites (`middleware.ts` & `/[tenant]`):**
  - Edge middleware dynamically intercepts subdomains (e.g. `alpha.yourdomain.com` or `alpha.localhost:3000`) and query overrides (`?tenant=acme`), rewriting requests directly to isolated tenant portals without exposing path redirects.
  - Automatically injects `x-tenant` context headers to deliver custom logos, brand badges, and accent themes across all layouts and server components via `lib/tenantConfig.ts`.

- **⚡ Portfolio Time Machine (Bi-Temporal Neon Ledger):**
  - Instant scrubbing timeline (`Live`, `T - 24h`, `T - 7d`) to inspect past portfolio states.
  - Cryptographically structured immutable compliance audit ledger (`audit_logs` table) recording every asset creation, liquidation, actor identity, and change delta for SOC 2 and fintech regulatory compliance.

- **🧠 Native AI Financial Risk Officer (Risk Sentinel):**
  - Server-side portfolio risk scanner analyzing asset weights, single-asset concentration bottlenecks, and sector beta exposure in real-time.
  - Actionable **1-Click AI Hedging Rebalancer** that computes optimal counter-balancing assets (e.g., Vanguard Total Bond ETF `BND`) and executes server-side mutations directly into Neon DB.

- **📉 Real-Time Market Shock Simulator (Monte Carlo & Stress-Testing):**
  - Interactive macroeconomic stress-test engine inside the multiplayer workspace (`@workspace`).
  - Pre-calibrated macro shock presets: **2008 Financial Crisis (-35%)**, **Fed +50bps Surprise Rate Hike (-9.5%)**, and **AI Super-Cycle Expansion (+22%)** alongside custom shock sliders.

- **👥 Institutional Maker-Checker Workflow (Four-Eyes Principle):**
  - Collaborative multiplayer workspace with optimistic cell locking and peer activity streams.
  - Institutional governance requiring dual-signoff authorization: Analysts propose portfolio rebalancing orders as "Makers", which Senior Partners "Check" and clear before executing live changes to Neon DB.

- **📈 Live Asset Holdings & Server Actions:**
  - Real-time asset portfolio tracking (AAPL, NVDA, TSLA, MSFT).
  - Next.js 15+ Server Actions (`lib/actions.ts`) for zero-API-boilerplate asset mutations (Add/Delete) with instant UI revalidation via `revalidatePath("/dashboard")`.

- **🔒 Enterprise Identity & Automated Neon Database Sync:**
  - Protected VIP dashboard routes (`/dashboard(.*)`) guarded by `@clerk/nextjs` Edge Middleware.
  - Cryptographically verified Webhook pipeline using **Svix** (`/api/webhooks/clerk`) that synchronizes Clerk user sign-ups into Neon PostgreSQL automatically.

- **🎨 Modern Dark/Light Theme:**
  - Class-based theme provider via `next-themes` and a hydration-safe `ThemeToggle` component.
  - Styled with modern Tailwind CSS v4 and `lucide-react` icons.

---

## 🏗️ Architecture & Data Flow

```mermaid
graph TD
  User([User / Browser]) --> MW[Edge Middleware: middleware.ts]
  
  MW -->|Public Route| Landing[Landing: app/page.tsx]
  MW -->|Tenant Route| TenantPortal["Tenant Portal: app/[tenant]/page.tsx"]
  MW -->|Protected VIP| Dashboard["Dashboard: app/dashboard/layout.tsx"]
  
  Dashboard --> SlotAnalytics["@analytics Slot (Live Holdings & Add Form)"]
  Dashboard --> SlotWorkspace["@workspace Slot (Multiplayer Workspace)"]

  ClerkAuth[Clerk Authentication] -->|user.created Webhook| WebhookRoute["API: app/api/webhooks/clerk/route.ts"]
  WebhookRoute -->|Svix Verification| NeonDB[(Neon PostgreSQL Serverless)]
  NeonDB --- DrizzleSchema["Drizzle ORM: db/schema.ts"]
  
  SlotAnalytics -->|Server Actions: addAsset / deleteAsset| NeonDB
```

---

## 📂 Project Structure

```text
finpulse-saas/
├── app/
│   ├── [tenant]/                  # Dynamic multi-tenant client portals
│   │   └── page.tsx
│   ├── api/
│   │   └── webhooks/
│   │       └── clerk/             # Cryptographically verified Svix webhook endpoint
│   │           └── route.ts
│   ├── dashboard/                 # Protected VIP Dashboard
│   │   ├── @analytics/            # Parallel Slot: Live asset analytics & form
│   │   │   ├── LiveStockFeed.tsx
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── @workspace/            # Parallel Slot: Multiplayer collaboration
│   │   │   ├── InteractiveWorkspace.tsx
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── layout.tsx             # Dashboard shell with theme toggle & slot grid
│   │   └── page.tsx               # Executive overview
│   ├── favicon.ico
│   ├── globals.css                # Tailwind CSS v4 import
│   ├── layout.tsx                 # Root layout with ClerkProvider & ThemeProvider
│   └── page.tsx                   # Landing page
├── components/
│   ├── AddAssetForm.tsx           # Client form hooked to Server Actions
│   ├── ThemeProvider.tsx          # next-themes wrapper
│   └── ThemeToggle.tsx            # Animated Light/Dark switch
├── db/
│   ├── drizzle.ts                 # Neon HTTP serverless connection
│   └── schema.ts                  # users, portfolios, assets schema
├── lib/
│   ├── actions.ts                 # Next.js Server Actions (addAsset, deleteAsset)
│   ├── getAssets.ts               # Database query helpers
│   ├── tenantConfig.ts            # Brand configurations for tenants
│   └── utils.ts                   # Class name merger (clsx + tailwind-merge)
├── types/
│   └── realtime.ts                # Real-time discriminated union event schemas
├── drizzle.config.ts              # Drizzle Kit configuration
├── middleware.ts                  # Clerk route protection middleware
├── package.json
└── tsconfig.json
```

---

## 🗄️ Database Schema

Defined in [`db/schema.ts`](file:///d:/finpulse-saas/db/schema.ts) using Drizzle ORM:

* **`users`**: Stores synchronized user profiles (`id`, `clerkId`, `email`, `name`, `createdAt`).
* **`portfolios`**: User-scoped portfolio containers (`id`, `userId`, `name`, `createdAt`).
* **`assets`**: Financial asset holdings (`id`, `portfolioId`, `ticker`, `name`, `price`, `changePct`).

---

## 🛠️ Getting Started

### 1. Prerequisites
- **Node.js**: v20.x or higher
- **Package Manager**: `npm`, `pnpm`, or `bun`
- **Neon Account**: [neon.tech](https://neon.tech/) (free serverless Postgres)
- **Clerk Account**: [clerk.com](https://clerk.com/) (authentication)

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/grvd5678/finpulse-saas.git
cd finpulse-saas
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...

# Neon Serverless PostgreSQL
DATABASE_URL=postgresql://<user>:<password>@<ep-name>.neon.tech/<dbname>?sslmode=require
```

### 4. Push Database Schema

Push the schema directly to your Neon database using Drizzle Kit:

```bash
npx drizzle-kit push
```

*(Optional: Launch Drizzle Studio to inspect data visually)*
```bash
npx drizzle-kit studio
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔔 Setting Up Clerk Webhooks

To sync Clerk user registrations to your Neon database:

1. Go to your **[Clerk Dashboard](https://dashboard.clerk.com)** ➔ **Webhooks**.
2. Click **Add Endpoint**.
3. Set the Endpoint URL:
   - **Local Testing:** Use ngrok/localtunnel (e.g., `https://xxxx.ngrok-free.app/api/webhooks/clerk`)
   - **Production:** `https://finpulse-saas-five.vercel.app/api/webhooks/clerk`
4. Under **Message Filtering**, select `user.created`.
5. Copy the **Signing Secret** (`whsec_...`) and paste it as `CLERK_WEBHOOK_SECRET` in your `.env.local` / Vercel Environment Variables.

---

## 🚢 Deployment on Vercel

1. Push your latest code to GitHub:
   ```bash
   git add .
   git commit -m "Update project documentation"
   git push origin main
   ```
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add the environment variables:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - `CLERK_WEBHOOK_SECRET`
   - `DATABASE_URL`
4. Click **Deploy**.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the Next.js development server with Turbopack |
| `npm run build` | Compiles the production build |
| `npm run start` | Runs the compiled production server |
| `npm run lint` | Runs ESLint across all files |
| `npx drizzle-kit push` | Applies schema changes directly to Neon PostgreSQL |
| `npx drizzle-kit studio` | Opens the local Drizzle Studio database browser |

---

## 📄 License

This project is licensed under the MIT License.
