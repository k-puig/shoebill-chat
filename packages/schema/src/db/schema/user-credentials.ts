import { bigint, pgTable, varchar } from "drizzle-orm/pg-core";

import { userProfilesTable } from "./user-profile.ts";

export const userCredentialsTable = pgTable("user_cred", {
  userId: bigint({ mode: "number" }).references(() => userProfilesTable.id),
  passwordHash: varchar({ length: 255 }).notNull(),
});
