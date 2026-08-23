import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

// Make sure it has process.env.DATABASE_URL!
const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql);