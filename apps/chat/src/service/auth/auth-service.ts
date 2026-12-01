import type { NodePgDatabase } from "drizzle-orm/node-postgres";

import { AuthRepository } from "./auth-repository";

export class AuthService {
  private authRepository: AuthRepository;

  constructor(db: NodePgDatabase) {
    this.authRepository = new AuthRepository(db);
  }
}
