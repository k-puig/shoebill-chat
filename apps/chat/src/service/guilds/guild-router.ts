import { Hono } from "hono";

import type { GuildService } from "./guild-service.ts";

export function guildRouter(guildService: GuildService): Hono {
  const router = new Hono().basePath("/");

  return router;
}
