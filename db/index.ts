import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

let db: ReturnType<typeof drizzle> | null = null;

export const getDb = () => {
  if (db) return db;

  const sql = neon(process.env.DATABASE_UR as string);
  db = drizzle({ client: sql });
  return db;
};
