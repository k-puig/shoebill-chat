import { UserProfilePage } from "@pages/user/user-page.tsx";
import { rootRoute } from "@router";
import { createRoute } from "@tanstack/react-router";
import { createElement } from "react";

const userBaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "shoebiller",
});

export const currentUserRoute = createRoute({
  getParentRoute: () => userBaseRoute,
  path: "$id",
  component: UserProfilePage,
  pendingMs: 0,
  pendingComponent: () =>
    createElement("p", { role: "status" }, "Loading user…"),
});

export const userRoute = userBaseRoute.addChildren([currentUserRoute]);
