import { NodePgDatabase } from "drizzle-orm/node-postgres";
import { Hono } from "hono";
import * as cookies from "hono/cookie";

import { AuthService } from "./auth-service";

export function authRouter(db: NodePgDatabase): Hono {
  const router = new Hono().basePath("/");
  const authService = new AuthService(db);

  router.post("/login", async (c) => {
    cookies.getCookie(c, "hi");
  });
  router.post("/token", async (c) => {});

  return router;
}
