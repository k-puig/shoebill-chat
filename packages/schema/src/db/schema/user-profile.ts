import { bigint, pgTable, uuid, varchar } from "drizzle-orm/pg-core";

export const userProfilesTable = pgTable("user_profile", {
  id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  authId: uuid(),
  name: varchar({ length: 50 }),
  description: varchar({ length: 500 }),
  pronouns: varchar({ length: 50 }),
});
