import { pgTable, serial, text, timestamp, numeric, integer } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  clerkId: text("clerk_id").notNull().unique(),
  email: text("email").notNull(),
  name: text("name"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const portfolios = pgTable("portfolios", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const assets = pgTable("assets", {
  id: serial("id").primaryKey(),
  portfolioId: integer("portfolio_id").references(() => portfolios.id, { onDelete: "cascade" }).notNull(),
  ticker: text("ticker").notNull(),
  name: text("name").notNull(),
  price: numeric("price", { precision: 12, scale: 2 }).notNull(),
  changePct: numeric("change_pct", { precision: 5, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// 🏛️ Immutable Audit Ledger for Compliance & Time Machine
export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  portfolioId: integer("portfolio_id").notNull(),
  action: text("action").notNull(), // 'ADD_ASSET' | 'DELETE_ASSET' | 'REBALANCE' | 'STRESS_TEST'
  ticker: text("ticker").notNull(),
  name: text("name").notNull(),
  price: numeric("price", { precision: 12, scale: 2 }).notNull(),
  changePct: numeric("change_pct", { precision: 5, scale: 2 }).notNull(),
  performedBy: text("performed_by").default("analyst_vip_01"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
