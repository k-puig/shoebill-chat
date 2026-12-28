import { bigint, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

import { userProfilesTable } from "./user-profile.ts";

export const userCredentialsTable = pgTable("user_cred", {
  userId: bigint({ mode: "number" })
    .references(() => userProfilesTable.id)
    .unique(),
  passwordHash: varchar({ length: 255 }).notNull(),
});

export const userRefreshTokensTable = pgTable("user_refresh", {
  userId: bigint({ mode: "number" })
    .references(() => userProfilesTable.id)
    .unique(),
  rtoken: varchar({ length: 255 }).notNull(),
  expires: timestamp({
    withTimezone: true,
    mode: "date",
  }).notNull(),
});
