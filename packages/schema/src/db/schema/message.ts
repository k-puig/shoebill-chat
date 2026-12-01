import { bigint, pgTable, varchar } from "drizzle-orm/pg-core";
import type { AnyPgColumn } from "drizzle-orm/pg-core/columns";

import { channelsTable } from "./channel.ts";
import { userProfilesTable } from "./user-profile.ts";

export const messagesTable = pgTable("message", {
  id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  contents: varchar({ length: 8000 }).notNull(),
  replyId: bigint("reply_id", { mode: "number" }).references(
    (): AnyPgColumn => messagesTable.id,
  ),
  channelId: bigint("channel_id", { mode: "number" }).references(
    () => channelsTable.id,
  ),
  userProfileId: bigint("user_profile_id", { mode: "number" }).references(
    () => userProfilesTable.id,
  ),
});

export const messageReactionsTable = pgTable("message_reaction", {
  emoji: varchar({ length: 64 }).notNull(),
  messageId: bigint("message_id", { mode: "number" })
    .references(() => messagesTable.id)
    .notNull(),
  userProfileId: bigint("user_profile_id", { mode: "number" })
    .references(() => userProfilesTable.id)
    .notNull(),
});
