import { Hono } from "hono";
import * as cookies from "hono/cookie";
import z from "zod";

import { userTokenRequest } from "./auth-schema.ts";
import type { AuthService } from "./auth-service.ts";
import { jwtMiddleware } from "./lib/jwt.ts";

const validShoebillJwtSchema = z.looseObject({
  aud: z.string(),
  iss: z.string(),
  sub: z.string(),
});

const refreshTokenRequestSchema = z.object({
  rtoken: z.base64(),
});

export function authRouter(
  authService: AuthService,
  domain: string,
  jwtSecret: string,
): Hono {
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

  router.get("/whoami", jwtMiddleware(jwtSecret, domain, domain), async (c) => {
    const parsedJwt = await validShoebillJwtSchema.safeParseAsync(
      c.var.verifiedJwt,
    );
    if (!parsedJwt.success) {
      return c.json({ message: "" }, 400);
    }

    return c.json(parsedJwt.data);
  });

  router.post("/refresh", async (c) => {
    const parsedToken = await refreshTokenRequestSchema.safeParseAsync(
      await c.req.json(),
    );
    if (!parsedToken.success) {
      return c.json({ message: "bad token" }, 400);
    }
    await authService.refresh(parsedToken.data.rtoken);
  });

  router.get("/info"); // TODO: return auth system info (i.e. has the server been seeded?)
  router.post("/init"); // TOOD: seed server with owner account if one does not exist

  return router;
}
