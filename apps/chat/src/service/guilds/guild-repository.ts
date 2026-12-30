import type { NodePgDatabase } from "drizzle-orm/node-postgres";

export interface GuildRepository {}

class GuildRepositoryImpl implements GuildRepository {
  private readonly db: NodePgDatabase;

  constructor(db: NodePgDatabase) {
    this.db = db;
  }
}

export function createGuildRepository(db: NodePgDatabase): GuildRepository {
  return new GuildRepositoryImpl(db);
}
