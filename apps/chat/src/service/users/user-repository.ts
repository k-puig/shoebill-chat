import type { NodePgDatabase } from "drizzle-orm/node-postgres";

export interface UserRepository {}

class UserRepositoryImpl implements UserRepository {
  private readonly db: NodePgDatabase;

  constructor(db: NodePgDatabase) {
    this.db = db;
  }
}

export function createUserRepository(db: NodePgDatabase): UserRepository {
  return new UserRepositoryImpl(db);
}
