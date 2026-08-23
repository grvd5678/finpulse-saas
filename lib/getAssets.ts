import { db } from "@/db/drizzle";
import { assets } from "@/db/schema";

export async function getLiveAssets() {
  try {
    const data = await db.select().from(assets);
    return data;
  } catch (error) {
    console.error("Error fetching assets from Neon:", error);
    return [];
  }
}