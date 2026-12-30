import { bigint, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

import { userProfilesTable } from "./user-profile.ts";

export const userCredentialsTable = pgTable("user_cred", {
  userId: uuid("user_id")
    .references(() => userProfilesTable.id)
    .unique()
    .notNull(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
});

export const userRefreshTokensTable = pgTable("user_refresh", {
  userId: uuid("user_id")
    .references(() => userProfilesTable.id)
    .notNull(),
  rtoken: varchar({ length: 255 }).notNull().unique(),
  expires: timestamp({
    withTimezone: true,
    mode: "date",
  }).notNull(),
});
