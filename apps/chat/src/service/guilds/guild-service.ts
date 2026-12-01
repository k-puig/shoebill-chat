import type { NodePgDatabase } from "drizzle-orm/node-postgres";

import { GuildRepository } from "./guild-repository";

export class GuildService {
  private guildRepository: GuildRepository;

  constructor(db: NodePgDatabase) {
    this.guildRepository = new GuildRepository(db);
  }
}
