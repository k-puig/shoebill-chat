import { Hono } from "hono";
import * as cookies from "hono/cookie";

import type { AuthService } from "./auth-service.ts";

export function authRouter(authService: AuthService): Hono {
  const router = new Hono().basePath("/");

  router.post("/login", async (c) => {
    cookies.getCookie(c, "hi");
  });
  router.post("/token", async (c) => {});

  return router;
}
