import { bigint, pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import type { AnyPgColumn } from "drizzle-orm/pg-core/columns";

import { channels } from "./channel.ts";
import { users } from "./user.ts";

export const messages = pgTable("message", {
  id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  contents: varchar({ length: 8000 }).notNull(),
  replyId: bigint("reply_id", { mode: "number" }).references(
    (): AnyPgColumn => messages.id,
  ),
  channelId: bigint("channel_id", { mode: "number" })
    .references(() => channels.id)
    .notNull(),
  userProfileId: uuid("user_profile_id")
    .references(() => users.id)
    .notNull(),
});

export const messageReactions = pgTable("message_reaction", {
  emoji: varchar({ length: 64 }).notNull(),
  messageId: bigint("message_id", { mode: "number" })
    .references(() => messages.id)
    .notNull(),
  userProfileId: uuid("user_profile_id")
    .references(() => users.id)
    .notNull(),
});
