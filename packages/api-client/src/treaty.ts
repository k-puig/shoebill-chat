import { treaty } from "@elysiajs/eden";
import type { App } from "@shoebill/api-gateway";

export type ApiClient = ReturnType<typeof treaty<App>>;

export const createApi = (baseUrl: string): ApiClient =>
	treaty<App>(baseUrl, { fetch: { credentials: "include" } });
