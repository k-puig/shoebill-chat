import {
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {login}

// https://tanstack.com/router/latest/docs/routing/code-based-routing
// ^ if you're confused on how this works

export const rootRoute = createRootRoute();

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
});


const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
]);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
});

export const router = createRouter({ routeTree });
