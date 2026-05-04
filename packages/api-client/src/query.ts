import { QueryClient } from "@tanstack/react-query";

export const createQueryClient = (): QueryClient =>
	new QueryClient({
		defaultOptions: {
			queries: {
				staleTime: 30_000,
				retry: 1,
				refetchOnWindowFocus: false,
			},
		},
	});

export const queryKeys = {
	health: ["health"] as const,
	auth: {
		session: ["auth", "session"] as const,
	},
} as const;
