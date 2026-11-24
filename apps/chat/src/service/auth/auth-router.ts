import { Hono } from "hono";

const authRouter = new Hono().basePath("/");

export { authRouter }
