import { NodePgDatabase } from "drizzle-orm/node-postgres";

export class AuthRepository {
  private db: NodePgDatabase;

  constructor(db: NodePgDatabase) {
    this.db = db;
  }
}
