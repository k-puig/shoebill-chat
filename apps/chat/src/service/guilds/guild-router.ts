import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { Hono } from "hono";

import { GuildService } from "./guild-service";

export function guildRouter(db: NodePgDatabase): Hono {
  const router = new Hono().basePath("/");
  const guildService = new GuildService(db);

  return router;
}
