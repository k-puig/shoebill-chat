//TODO: im unsure where the best place to put this query client.
//      maybe it's best here. so it's easily configured.
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
});
