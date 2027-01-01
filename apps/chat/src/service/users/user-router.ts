import { Hono } from "hono";

import type { UserService } from "./user-service.ts";

export function userRouter(userService: UserService): Hono {
  const router = new Hono().basePath("/");

  router.get("/:id", async (c) => {
    const id = c.req.param("id");
    const user = await userService.fetchUser(id);
    return c.json(user);
  });

  router.post("/init"); // TOOD: seed server with owner account if one does not exist

  return router;
}
