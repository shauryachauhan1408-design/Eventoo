import { Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import { relations } from "./relations";

const createDb = () => {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL_POOLED });
  return drizzle({ client: pool, relations });
};

let db: ReturnType<typeof createDb> | null = null;

export const getDb = () => {
  if (!db) {
    db = createDb();
  }
  return db;
};
