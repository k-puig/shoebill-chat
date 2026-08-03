import { integer, pgEnum, pgTable, varchar } from "drizzle-orm/pg-core";
import { guildsTable } from "./guild.ts";

export const channelTypesEnum = pgEnum("channel_types", ["voice", "text"]);

export const channelsTable = pgTable("channels", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  description: varchar({ length: 255 }),
  type: channelTypesEnum().default("text"),
  guildId: integer("guild_id").references(() => guildsTable.id),
});
