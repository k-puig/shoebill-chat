import { currentChatWindowRoute } from "@pages/server/components/chat-window/chat-window-route";

import { rootRoute } from "@router";
import { createRoute, redirect } from "@tanstack/react-router";
import { ServerPage } from "./Server";

const ServerPageBaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "swamp",
});

export const currentServerRoute = createRoute({
  getParentRoute: () => ServerPageBaseRoute,
  path: "$serverId",
  component: ServerPage,
  pendingMs: 0,
});

const serverLandingRoute = createRoute({
  getParentRoute: () => currentServerRoute,
  path: "/",
  beforeLoad: ({ params }) => {
    throw redirect({
      to: "/swamp/$serverId/channel/$channelId",
      params: {
        //TODO: later this will be user defined landing page
        serverId: params.serverId,
        channelId: "general",
      },
    });
  },
});

export const serverRoute = ServerPageBaseRoute.addChildren([
  currentServerRoute.addChildren([
    serverLandingRoute,
    currentChatWindowRoute,
  ]),
]);
