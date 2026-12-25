import type { NodePgDatabase } from "drizzle-orm/node-postgres";

export interface AuthRepository {}

class AuthRepositoryImpl implements AuthRepository {
  private readonly db: NodePgDatabase;

  constructor(db: NodePgDatabase) {
    this.db = db;
  }
}

export function createAuthRepository(db: NodePgDatabase): AuthRepository {
  return new AuthRepositoryImpl(db);
}
