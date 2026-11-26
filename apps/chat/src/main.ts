import { userProfilesTable } from "@shoebill/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Hono } from "hono";
import { logger } from "hono/logger";

import { AuthRouter } from "./service/auth/auth-router.ts";
import { MessageRouter } from "./service/chat/message-router.ts";
import { UserRouter } from "./service/users/user-router.ts";

const db = drizzle(process.env.DATABASE_URL!);
await migrate(db, { migrationsFolder: "./drizzle" });

const app = new Hono().basePath("/api/v1");
app.use(logger());

app.get("/", async (c) => {
  if (c.req.query("test-db") === "1") {
    const [profile] = await db
      .insert(userProfilesTable)
      .values({ name: "DB connection test" })
      .returning({ id: userProfilesTable.id });
    return c.json(profile, 201);
  }

  return c.json({ text: "Hello world" });
});

app.route("/auth", AuthRouter(db));
app.route("/message", MessageRouter(db));
app.route("/user", UserRouter(db));

Bun.serve({
  port: 3000,
  fetch: app.fetch,
});
