import { SendMessageRequestDto } from "@service/chat/rest-dto/request/send-message-request-dto.ts";
import { UpdateMessageRequestDto } from "@service/chat/rest-dto/request/update-message-request-dto.ts";
import { db, migrate, userProfilesTable } from "@shoebill/schema";
import { Hono } from "hono";
import { logger } from "hono/logger";
import { MainServiceAdapter } from "./main-service-adapter.ts";

await migrate(db, { migrationsFolder: "./drizzle" });

const app = new Hono().basePath("/api/v1");
const serviceAdapter = new MainServiceAdapter();
app.use(logger());

app.get("/", async (c) => {
  if (c.req.query("test-db") === "1") {
    const [profile] = await db.insert(userProfilesTable)
      .values({ name: "DB connection test" })
      .returning({ id: userProfilesTable.id });
    return c.json(profile, 201);
  }

  return c.text("Hello world");
});
app.get("/user/:id", async (c) => {
  const id = c.req.param("id");
  const user = await serviceAdapter.fetchUser(id);
  return c.json(user);
});
app.get("/message/:id", async (c) => {
  const id = c.req.param("id");
  const message = await serviceAdapter.fetchMessage(id);
  return c.json(message);
});
app.post("/message", async (c) => {
  const message = await c.req.json<SendMessageRequestDto>();

  const response = await serviceAdapter.sendMessage(message);
  if (response.success) c.status(200);
  return c.json(response);
});
app.delete("/message/:id", async (c) => {
  const messageId = c.req.param("id");

  const response = await serviceAdapter.deleteMessage(messageId);
  if (response.message) c.status(200);
  return c.json(response);
});
app.patch("/message/:id", async (c) => {
  const message = await c.req.json<UpdateMessageRequestDto>();

  const response = await serviceAdapter.updateMessage(message);
  if (response.success) c.status(200);
  return c.json(response);
});

if (import.meta.main) {
  Deno.serve({ port: 3000 }, app.fetch);
}

export default app;
