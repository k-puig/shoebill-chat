import {
  userCredentialsTable,
  userProfilesTable,
  userRefreshTokensTable,
} from "@shoebill/schema";
import { eq, getColumns } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import z from "zod";

const userCredentialsSchema = z.object({
  userId: z.uuidv7(),
  passwordHash: z.string(),
});
type UserCredentials = z.infer<typeof userCredentialsSchema>;

const userRefreshTokenSchema = z.object({
  userId: z.uuidv7(),
  rtoken: z.base64(),
  expires: z.date(),
});
type UserRefreshToken = z.infer<typeof userRefreshTokenSchema>;

export interface AuthRepository {
  getUserCredentialsFromUsername(username: string): Promise<UserCredentials[]>;
  createRefreshToken(
    userId: string,
    token: string,
    expires: Date,
  ): Promise<UserRefreshToken[]>;
  getUserRefreshTokenByToken(rtoken: string): Promise<UserRefreshToken[]>;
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

  async createRefreshToken(
    userId: string,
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
      .returning({
        userId: userRefreshTokensTable.userId,
        rtoken: userRefreshTokensTable.rtoken,
        expires: userRefreshTokensTable.expires,
      });

    return z.array(userRefreshTokenSchema).parse(result);
  }

  async getUserRefreshTokenByToken(
    rtoken: string,
  ): Promise<UserRefreshToken[]> {
    // const result = await this.db
    //   .select()
    //   .from(userRefreshTokensTable)
    //   .where(eq(userRefreshTokensTable.rtoken, rtoken));
    throw new Error("Method not implemented.");
  }
}

export function createAuthRepository(db: NodePgDatabase): AuthRepository {
  return new AuthRepositoryImpl(db);
}
