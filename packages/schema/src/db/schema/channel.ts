import { bigint, pgEnum, pgTable, varchar } from "drizzle-orm/pg-core";

import { guildsTable } from "./guild.ts";

export const channelTypesEnum = pgEnum("channel_type", ["voice", "text"]);

export const channelsTable = pgTable("channel", {
  id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  description: varchar({ length: 255 }),
  type: channelTypesEnum().default("text").notNull(),
  guildId: bigint("guild_id", { mode: "number" })
    .references(() => guildsTable.id)
    .notNull(),
});
