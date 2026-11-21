import { Hono } from "@hono/hono";

const app = new Hono();
app.get("/", (c) => c.text("Hello world"));

export default app;

if (import.meta.main) {
  Deno.serve({ port: 3000 }, app.fetch);
}
