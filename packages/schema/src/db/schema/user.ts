import { sql } from "drizzle-orm";
import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const users = pgTable("user_profile", {
  id: uuid()
    .primaryKey()
    .default(sql`uuidv7()`)
    .notNull(),
  username: varchar({ length: 50 }).unique().notNull(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  description: varchar({ length: 500 }),
  pronouns: varchar({ length: 50 }),
});

export const refreshTokens = pgTable("user_refresh", {
  userId: uuid("user_id")
    .references(() => users.id)
    .notNull(),
  rtoken: varchar({ length: 255 }).notNull().unique(),
  expires: timestamp({
    withTimezone: true,
    mode: "date",
  }).notNull(),
});
