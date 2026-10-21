'use server'

import { db } from "@/db/drizzle";
import { assets, auditLogs } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

export async function addAsset(formData: FormData) {
  const ticker = formData.get("ticker") as string;
  const name = formData.get("name") as string;
  const price = formData.get("price") as string;
  const changePct = formData.get("changePct") as string;
  const portfolioId = 1; 

  const formattedTicker = ticker.toUpperCase().trim();

  // 1. Insert into live assets
  await db.insert(assets).values({
    portfolioId,
    ticker: formattedTicker,
    name,
    price,
    changePct,
  });

  // 2. Append immutable record to compliance audit ledger
  try {
    await db.insert(auditLogs).values({
      portfolioId,
      action: "ADD_ASSET",
      ticker: formattedTicker,
      name,
      price,
      changePct,
      performedBy: "analyst_vip_01",
      notes: "Manual portfolio asset acquisition via Dashboard",
    });
  } catch (err) {
    console.error("Failed to append to audit ledger:", err);
  }

  revalidatePath("/dashboard");
}

export async function deleteAsset(id: number) {
  // Query asset before deletion for audit record
  const existing = await db.select().from(assets).where(eq(assets.id, id)).limit(1);

  await db.delete(assets).where(eq(assets.id, id));

  if (existing.length > 0) {
    const item = existing[0];
    try {
      await db.insert(auditLogs).values({
        portfolioId: item.portfolioId,
        action: "DELETE_ASSET",
        ticker: item.ticker,
        name: item.name,
        price: item.price,
        changePct: item.changePct,
        performedBy: "analyst_vip_01",
        notes: `Liquidated asset record #${id}`,
      });
    } catch (err) {
      console.error("Failed to append delete to audit ledger:", err);
    }
  }

  revalidatePath("/dashboard");
}

// 🛡️ One-click AI hedge rebalancer server action
export async function applyAiHedge(ticker: string, name: string, price: string, changePct: string) {
  const portfolioId = 1;

  await db.insert(assets).values({
    portfolioId,
    ticker: ticker.toUpperCase(),
    name,
    price,
    changePct,
  });

  try {
    await db.insert(auditLogs).values({
      portfolioId,
      action: "REBALANCE",
      ticker: ticker.toUpperCase(),
      name,
      price,
      changePct,
      performedBy: "ai_risk_sentinel",
      notes: "Automated macro hedging recommendation applied",
    });
  } catch (err) {
    console.error("Failed to append AI hedge to audit ledger:", err);
  }

  revalidatePath("/dashboard");
}
