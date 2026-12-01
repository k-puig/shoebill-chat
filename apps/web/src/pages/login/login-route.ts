import { LoginPage } from "@pages/login/login-page.tsx";
import { rootRoute } from "@router";
import { createRoute } from "@tanstack/react-router";

export const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "login",
  component: LoginPage,
});

export const loginIndexRoute = createRoute({
  getParentRoute: () => loginRoute,
  path: "/",
});

export const loginCallbackRoute = createRoute({
  getParentRoute: () => loginRoute,
  path: "/callback",
});
