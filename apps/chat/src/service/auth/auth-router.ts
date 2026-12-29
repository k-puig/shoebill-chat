import { Hono } from "hono";
import * as cookies from "hono/cookie";

import { userTokenRequest } from "./auth-schema.ts";
import type { AuthService } from "./auth-service.ts";

export function authRouter(authService: AuthService): Hono {
  const router = new Hono().basePath("/");

  router.post("/token", async (c) => {
    const body = await c.req.json();
    const credentialsResult = userTokenRequest.safeParse(body);
    if (!credentialsResult.success) {
      return c.json(
        { message: "Unable to parse incoming request body JSON" },
        400,
      );
    }

    const { username, password } = credentialsResult.data;
    const tokenResult = await authService.login(username, password);
    if (!tokenResult.success) {
      if (
        tokenResult.error === "ambiguous_credentials" ||
        tokenResult.error === "error_making_tokens"
      ) {
        return c.json(
          { message: `Internal server error ${tokenResult.error}` },
          500,
        );
      }
      return c.json({ message: "Invalid username or password" }, 401);
    }

    return c.json(
      {
        token: tokenResult.token,
      },
      200,
    );
  });

  return router;
}
