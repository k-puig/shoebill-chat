import { sql } from "drizzle-orm";
import { pgTable, uuid, varchar } from "drizzle-orm/pg-core";

export const userProfilesTable = pgTable("user_profile", {
  id: uuid()
    .primaryKey()
    .default(sql`uuidv7()`)
    .notNull(),
  username: varchar({ length: 50 }).unique().notNull(),
  description: varchar({ length: 500 }),
  pronouns: varchar({ length: 50 }),
});
