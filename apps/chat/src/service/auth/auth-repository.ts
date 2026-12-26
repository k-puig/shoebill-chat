import { userCredentialsTable, userProfilesTable } from "@shoebill/schema";
import { eq, getColumns } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import z from "zod";

const userCredentialsSchema = z.object({
  userId: z.number(),
  passwordHash: z.string(),
});
type UserCredentials = z.infer<typeof userCredentialsSchema>;

export interface AuthRepository {
  getUserCredentialsFromUsername(username: string): Promise<UserCredentials[]>;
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
}

export function createAuthRepository(db: NodePgDatabase): AuthRepository {
  return new AuthRepositoryImpl(db);
}
