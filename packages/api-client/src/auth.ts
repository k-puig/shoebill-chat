import { createAuthClient } from "better-auth/react";

export type BetterAuthClient = ReturnType<typeof createAuthClient>;

export const createBetterAuthClient = (baseURL: string): BetterAuthClient =>
	createAuthClient({
		baseURL: `${baseURL}/auth`,
	});
