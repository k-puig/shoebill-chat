import { bigint, pgTable, varchar } from "drizzle-orm/pg-core";

export const userProfilesTable = pgTable("user_profile", {
  id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  username: varchar({ length: 50 }).unique(),
  description: varchar({ length: 500 }),
  pronouns: varchar({ length: 50 }),
});
