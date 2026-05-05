import { createClient } from "@connectrpc/connect";
import { createConnectTransport } from "@connectrpc/connect-node";
import { cors } from "@elysiajs/cors";
import { openapi } from "@elysiajs/openapi";
import { authPlugin } from "@shoebill/auth/plugin";
import { GreeterService } from "@shoebill/protos";
import { Elysia, t } from "elysia";

const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";
const exampleRpcPort = process.env.EXAMPLE_RPC_PORT ?? 3500;

const transport = createConnectTransport({
  httpVersion: "2",
  baseUrl: `http://localhost:${exampleRpcPort}`,
});
const client = createClient(GreeterService, transport);

export const app = new Elysia()
  .use(cors({ origin: webOrigin, credentials: true }))
  .use(
    openapi({
      path: "/docs",
      documentation: {
        info: {
          title: "Shoebill API",
          version: "0.0.0",
          description: "Shoebill gateway API",
        },
        tags: [
          { name: "system", description: "Health and metadata" },
          { name: "auth", description: "Authentication and sessions" },
        ],
      },
    }),
  )
  .get("/healthz", () => ({ status: "ok" as const, ts: Date.now() }), {
    response: t.Object({
      status: t.Literal("ok"),
      ts: t.Number(),
    }),
    detail: { tags: ["system"], summary: "Liveness probe" },
  })
  .get("/example", () => {
    return client.sayHello({ name: "Woirld" });
  })
  .use(authPlugin);

export type App = typeof app;
