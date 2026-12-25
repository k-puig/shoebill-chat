import type { NodePgDatabase } from "drizzle-orm/node-postgres";

export interface MessageRepository {}

class MessageRepositoryImpl implements MessageRepository {
  private readonly db: NodePgDatabase;

  constructor(db: NodePgDatabase) {
    this.db = db;
  }
}

export function createMessageRepository(db: NodePgDatabase): MessageRepository {
  return new MessageRepositoryImpl(db);
}
