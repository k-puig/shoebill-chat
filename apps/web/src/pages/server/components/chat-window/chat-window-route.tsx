import { ChatWindow } from "@pages/server/components/chat-window/chat-window.tsx";
import { currentServerRoute } from "@pages/server/server-route";
import { createRoute } from "@tanstack/react-router";

export const currentChatWindowRoute = createRoute({
  getParentRoute: () => currentServerRoute,
  path: "channel/$channelId",
  component: ChatWindow,
  pendingMs: 0,
});

