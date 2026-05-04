import { Elysia } from "elysia";
import { authPlugin } from "./plugin.ts";

const port = Number(process.env.PORT ?? 4001);

new Elysia().use(authPlugin).listen(port, ({ hostname, port }) => {
	console.log(`[auth] standalone serving on http://${hostname}:${port}`);
});
