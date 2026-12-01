import type { NodePgDatabase } from "drizzle-orm/node-postgres";

export class UserRepository {
  private db: NodePgDatabase;

  constructor(db: NodePgDatabase) {
    this.db = db;
  }
}
