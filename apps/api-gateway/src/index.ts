import { app } from "./app.ts";

const port = Number(process.env.PORT ?? 4000);

app.listen(port, ({ hostname, port }) => {
	console.log(`[api-gateway] http://${hostname}:${port}`);
});
