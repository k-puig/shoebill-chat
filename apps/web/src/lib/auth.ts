import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, authClient } from "./api.ts";

export const sessionQueryKey = ["auth", "me"] as const;

export const sessionQueryOptions = {
	queryKey: sessionQueryKey,
	queryFn: async () => {
		const { data, error } = await api.auth.me.get();
		if (error) throw error;
		return data.session;
	},
} as const;

export function useSession() {
	return useQuery(sessionQueryOptions);
}

export function useSignOut() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async () => {
			await authClient.signOut();
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: sessionQueryKey });
		},
	});
}
