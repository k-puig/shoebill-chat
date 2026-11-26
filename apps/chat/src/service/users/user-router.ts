import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { Hono } from "hono";

import { UserService } from "./user-service";

export function UserRouter(db: NodePgDatabase): Hono {
  const userRouter = new Hono().basePath("/");
  const userService = new UserService(db);

  userRouter.get("/:id", async (c) => {
    const id = c.req.param("id");
    const user = await userService.fetchUser(id);
    return c.json(user);
  });

  return userRouter;
}
