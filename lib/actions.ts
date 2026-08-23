'use server'

import { db } from "@/db/drizzle";
import { assets } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

export async function addAsset(formData: FormData) {
  const ticker = formData.get("ticker") as string;
  const name = formData.get("name") as string;
  const price = formData.get("price") as string;
  const changePct = formData.get("changePct") as string;
  
  const portfolioId = 1; 

  await db.insert(assets).values({
    portfolioId,
    ticker: ticker.toUpperCase(),
    name,
    price,
    changePct,
  });

  revalidatePath("/dashboard");
}

export async function deleteAsset(id: number) {
  await db.delete(assets).where(eq(assets.id, id));
  revalidatePath("/dashboard");
}