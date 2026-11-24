import { createRoute, createRouter } from "@tanstack/react-router";
import { rootRoute } from "./root-route";
import { HomePage } from "@pages/home/home-page.tsx";
import { loginRoute } from "@pages/login/login-route.ts";

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const routeTree = rootRoute.addChildren([homeRoute, loginRoute]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
