import { ChatWindow } from "@pages/server/components/chat-window/chat-window.tsx";
import { rootRoute } from "@router";
import { createRoute } from "@tanstack/react-router";

const chatWindowBaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "swamp",
});

export const currentChatWindowRoute = createRoute({
  getParentRoute: () => chatWindowBaseRoute,
  path: "$id",
  component: ChatWindow,
  pendingMs: 0,
});

export const chatWindowRoute = chatWindowBaseRoute.addChildren([
  currentChatWindowRoute,
]);
