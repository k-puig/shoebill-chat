import { UserPage } from "@pages/user/user-page.tsx";
import { fetchUser } from "@pages/user/api/user-api";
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
  loader: ({ params }) => fetchUser(params.id),
  component: UserPage,
  pendingMs: 0,
  pendingComponent: () => createElement("p", { role: "status" }, "Loading user…")
});

export const userRoute = userBaseRoute.addChildren([currentUserRoute]);
