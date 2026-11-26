import { NodePgDatabase } from "drizzle-orm/node-postgres";
import { Hono } from "hono";
import * as cookies from "hono/cookie";

import { AuthService } from "./auth-service";

export function AuthRouter(db: NodePgDatabase): Hono {
  const authRouter = new Hono().basePath("/");
  const authService = new AuthService(db);

  authRouter.post("/login", async (c) => {
    cookies.getCookie(c, "hi");
  });
  authRouter.post("/token", async (c) => {});

  return authRouter;
}
