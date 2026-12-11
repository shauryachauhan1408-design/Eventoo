import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { relations } from "./relations";

const createDb = () => {
  const client = neon(process.env.DATABASE_URL as string);
  return drizzle({ client, relations });
};

let db: ReturnType<typeof createDb> | null = null;

export const getDb = () => {
  if (!db) {
    db = createDb();
  }
  return db;
};
