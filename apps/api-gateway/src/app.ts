import { cors } from "@elysiajs/cors";
import { openapi } from "@elysiajs/openapi";
import { authPlugin } from "@shoebill/auth/plugin";
import { Elysia, t } from "elysia";

const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";

export const app = new Elysia()
	.use(cors({ origin: webOrigin, credentials: true }))
	.use(
		openapi({
			path: "/docs",
			documentation: {
				info: {
					title: "Shoebill API",
					version: "0.0.0",
					description: "Shoebill gateway API",
				},
				tags: [
					{ name: "system", description: "Health and metadata" },
					{ name: "auth", description: "Authentication and sessions" },
				],
			},
		}),
	)
	.get("/healthz", () => ({ status: "ok" as const, ts: Date.now() }), {
		response: t.Object({
			status: t.Literal("ok"),
			ts: t.Number(),
		}),
		detail: { tags: ["system"], summary: "Liveness probe" },
	})
	.use(authPlugin);

export type App = typeof app;
