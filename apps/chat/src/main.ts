import { db, migrate, userProfilesTable } from "@shoebill/schema";
import { Hono } from "hono";
import { logger } from "hono/logger";

import { authRouter } from "./service/auth/auth-router.ts";
import { messageRouter } from "./service/chat/message-router.ts";
import { userRouter } from "./service/users/user-router.ts";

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

app.route("/auth", authRouter);
app.route("/message", messageRouter);
app.route("/user", userRouter);

Bun.serve({
  port: 3000,
  fetch: app.fetch,
});
