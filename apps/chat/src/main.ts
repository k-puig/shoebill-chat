import { users } from "@shoebill/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Hono } from "hono";
import { logger } from "hono/logger";

import { loadConfig } from "./config/load.ts";
import {
  authRouter,
  createAuthRepository,
  createAuthService,
} from "./service/auth/index.ts";
import {
  createMessageRepository,
  createMessageService,
  messageRouter,
} from "./service/chat/index.ts";
import {
  createGuildRepository,
  createGuildService,
  guildRouter,
} from "./service/guilds/index.ts";
import {
  createUserRepository,
  createUserService,
  userRouter,
} from "./service/users/index.ts";

const config = loadConfig();

const db = drizzle(config.dbUrl);
await migrate(db, { migrationsFolder: "./drizzle" });

const app = new Hono().basePath("/api/v1");
app.use(logger());

app.get("/", async (c) => {
  return c.json({ text: "Hello world" });
});

const authRepository = createAuthRepository(db);
const authService = createAuthService({
  authRepository,
  domain: config.shoebillDomain,
  shoebillInitCode: config.shoebillInitCode,
  jwtSecret: config.jwtSecret,
});

const guildRepository = createGuildRepository(db);
const guildService = createGuildService(guildRepository);

const messageRepository = createMessageRepository(db);
const messageService = createMessageService(messageRepository);

const userRepository = createUserRepository(db);
const userService = createUserService(userRepository);

app.route(
  "/auth",
  authRouter(authService, config.shoebillDomain, config.jwtSecret),
);
app.route("/guild", guildRouter(guildService));
app.route("/message", messageRouter(messageService));
app.route("/user", userRouter(userService));

console.log(
  `Starting shoebill chat server (${config.shoebillDomain}) on port ${config.port}`,
);
Bun.serve({
  port: config.port,
  fetch: app.fetch,
});
