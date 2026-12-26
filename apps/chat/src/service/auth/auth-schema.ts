import { z } from "@hono/zod-openapi";

export const userTokenRequest = z.object({
  username: z.string(),
  password: z.string(),
});
