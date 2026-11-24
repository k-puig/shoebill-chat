import { Hono } from "hono";
import { UserService } from "./user-service";

const userRouter = new Hono().basePath("/");
const userService = new UserService();

userRouter.get("/user/:id", async (c) => {
  const id = c.req.param("id");
  const user = await userService.fetchUser(id);
  return c.json(user);
});

export { userRouter }
