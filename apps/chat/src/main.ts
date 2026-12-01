import { userProfilesTable } from "@shoebill/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Hono } from "hono";
import { logger } from "hono/logger";

import { loadConfig } from "./config/load.ts";
import { authRouter } from "./service/auth/auth-router.ts";
import { messageRouter } from "./service/chat/message-router.ts";
import { guildRouter } from "./service/guilds/guild-router.ts";
import { userRouter } from "./service/users/user-router.ts";

const config = loadConfig();

const db = drizzle(config.dbUrl);
await migrate(db, { migrationsFolder: "./drizzle" });

const app = new Hono().basePath("/api/v1");
app.use(logger());

app.get("/", async (c) => {
  return c.json({ text: "Hello world" });
});

app.route("/auth", authRouter(db));
app.route("/guild", guildRouter(db));
app.route("/message", messageRouter(db));
app.route("/user", userRouter(db));

Bun.serve({
  port: config.port,
  fetch: app.fetch,
});
