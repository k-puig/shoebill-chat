import { userCredentialsTable, userProfilesTable } from "@shoebill/schema";
import { eq, getColumns } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import z from "zod";

import { userRefreshTokensTable } from "../../../../../packages/schema/src/db/schema/user-credentials";

const userCredentialsSchema = z.object({
  userId: z.number(),
  passwordHash: z.string(),
});
type UserCredentials = z.infer<typeof userCredentialsSchema>;

const userRefreshTokenSchema = z.object({
  userId: z.number(),
  rtoken: z.base64(),
  expires: z.date(),
});
type UserRefreshToken = z.infer<typeof userRefreshTokenSchema>;

export interface AuthRepository {
  getUserCredentialsFromUsername(username: string): Promise<UserCredentials[]>;
  updateRefreshToken(
    userId: number,
    token: string,
    expires: Date,
  ): Promise<UserRefreshToken[]>;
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
      .select(getColumns(userCredentialsTable))
      .from(userCredentialsTable)
      .innerJoin(
        userProfilesTable,
        eq(userCredentialsTable.userId, userProfilesTable.id),
      )
      .where(eq(userProfilesTable.username, username));

    return z.array(userCredentialsSchema).parse(credentials);
  }

  async updateRefreshToken(
    userId: number,
    token: string,
    expires: Date,
  ): Promise<UserRefreshToken[]> {
    const result = await this.db
      .insert(userRefreshTokensTable)
      .values({
        userId: userId,
        rtoken: token,
        expires: expires,
      })
      .onConflictDoUpdate({
        target: userRefreshTokensTable.userId,
        set: { rtoken: token, expires: expires },
      })
      .returning({
        userId: userRefreshTokensTable.userId,
        rtoken: userRefreshTokensTable.rtoken,
        expires: userRefreshTokensTable.expires,
      });

    return z.array(userRefreshTokenSchema).parse(result);
  }
}

export function createAuthRepository(db: NodePgDatabase): AuthRepository {
  return new AuthRepositoryImpl(db);
}
