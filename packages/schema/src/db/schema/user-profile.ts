import { bigint, pgTable, text, varchar } from "drizzle-orm/pg-core";
import { user as authUser } from "./auth-schema.ts";

export const userProfilesTable = pgTable("user_profile", {
  id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 50 }),
  description: varchar({ length: 500 }),
  pronouns: varchar({ length: 50 }),
  authId: text("auth_id").references(() => authUser.id),
});
