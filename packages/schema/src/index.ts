import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";

const db = drizzle(process.env.DATABASE_URL!);

export { db };
export { migrate };
export { userProfilesTable } from "./db/schema/user-profile.ts";
