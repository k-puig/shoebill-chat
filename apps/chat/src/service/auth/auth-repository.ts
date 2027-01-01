import { refreshTokens, users } from "@shoebill/schema";
import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";

type UserCredentials = {
  userId: string;
  passwordHash: string;
};

type UserRefreshToken = {
  userId: string;
  rtoken: string;
  expires: Date;
};

export interface AuthRepository {
  getUserCredentialsFromUsername(username: string): Promise<UserCredentials[]>;
  createRefreshToken(
    userId: string,
    token: string,
    expires: Date,
  ): Promise<UserRefreshToken[]>;
  getRefreshTokenDataByToken(rtoken: string): Promise<UserRefreshToken[]>;
}

class AuthRepositoryImpl implements AuthRepository {
  private readonly db: NodePgDatabase;

  constructor(db: NodePgDatabase) {
    this.db = db;
  }

  async getUserCredentialsFromUsername(
    username: string,
  ): Promise<UserCredentials[]> {
    const credentials = await this.db
      .select({ userId: users.id, passwordHash: users.passwordHash })
      .from(users)
      .where(eq(users.username, username));

    return credentials;
  }

  async createRefreshToken(
    userId: string,
    token: string,
    expires: Date,
  ): Promise<UserRefreshToken[]> {
    const result = await this.db
      .insert(refreshTokens)
      .values({
        userId: userId,
        rtoken: token,
        expires: expires,
      })
      .returning({
        userId: refreshTokens.userId,
        rtoken: refreshTokens.rtoken,
        expires: refreshTokens.expires,
      });

    return result;
  }

  async getRefreshTokenDataByToken(
    rtoken: string,
  ): Promise<UserRefreshToken[]> {
    const result = await this.db
      .select()
      .from(refreshTokens)
      .where(eq(refreshTokens.rtoken, rtoken));
    return result;
  }
}

export function createAuthRepository(db: NodePgDatabase): AuthRepository {
  return new AuthRepositoryImpl(db);
}
