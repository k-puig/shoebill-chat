import { bigint, pgTable, varchar } from "drizzle-orm/pg-core";

export const guildsTable = pgTable("guild", {
  id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
});
