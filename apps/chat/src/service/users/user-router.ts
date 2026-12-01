import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { Hono } from "hono";

import { UserService } from "./user-service";

export function userRouter(db: NodePgDatabase): Hono {
  const router = new Hono().basePath("/");
  const userService = new UserService(db);

  router.get("/:id", async (c) => {
    const id = c.req.param("id");
    const user = await userService.fetchUser(id);
    return c.json(user);
  });

  return router;
}
