import { chatWindowRoute } from "@pages/server/components/chat-window/chat-window-route";
import { HomePage } from "@pages/home/home-page.tsx";
import { loginRoute } from "@pages/login/login-route.ts";
import { userRoute } from "@pages/user/user-route.ts";
import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

// https://tanstack.com/router/latest/docs/routing/code-based-routing
// ^ if you're confused on how this works

// TLDR: write routes within their own domain/page.
//       import them here to be integrated with the
//       tree.
//       easier to manage overall

export const rootRoute = createRootRoute();

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  userRoute,
  chatWindowRoute,
]);

export const router = createRouter({ routeTree });
