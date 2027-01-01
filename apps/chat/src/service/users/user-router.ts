import { Hono } from "hono";
import z from "zod";

import { passwordSchema, usernameSchema } from "./lib/user-schema.ts";
import type { UserService } from "./user-service.ts";

const initRequestSchema = z.object({
  initCode: z.string(),
  username: usernameSchema,
  password: passwordSchema,
});

export function userRouter(userService: UserService): Hono {
  const router = new Hono().basePath("/");

  router.get("/:id", async (c) => {
    const id = c.req.param("id");
    const user = await userService.fetchUser(id);
    return c.json(user);
  });

  router.post("/init", async (c) => {
    const initRequest = await initRequestSchema.safeParseAsync(
      await c.req.json(),
    );
    if (!initRequest.success) {
      return c.json({ message: "bad request data" }, 400);
    }

    return c.json(initRequest.data); // TODO replace with service req
  });

  return router;
}
