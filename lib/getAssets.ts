import { db } from "@/db/drizzle";
import { assets, auditLogs } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function getLiveAssets() {
  try {
    const data = await db.select().from(assets);
    return data;
  } catch (error) {
    console.error("Error fetching assets from Neon:", error);
    return [];
  }
}

export async function getAuditLogs(limitCount = 10) {
  try {
    const logs = await db
      .select()
      .from(auditLogs)
      .orderBy(desc(auditLogs.createdAt))
      .limit(limitCount);
    return logs;
  } catch (error) {
    console.error("Error fetching audit logs from Neon:", error);
    return [];
  }
}
