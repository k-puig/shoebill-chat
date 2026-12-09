import { ChannelPage } from "@pages/channel/channel-page.tsx";
import { rootRoute } from "@router";
import { createRoute } from "@tanstack/react-router";

const channelBaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "swamp",
});

export const currentChannelRoute = createRoute({
  getParentRoute: () => channelBaseRoute,
  path: "$id",
  component: ChannelPage,
  pendingMs: 0,
});

export const channelRoute = channelBaseRoute.addChildren([currentChannelRoute]);
