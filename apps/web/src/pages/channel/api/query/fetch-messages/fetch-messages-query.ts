import { queryOptions } from "@tanstack/react-query";
import { fetchMessages } from "./fetch-messages-api";

export function fetchMessagesQuery(channelId: string) {
  return queryOptions({
    queryKey: ["channel", channelId],
    queryFn: async function () {
      return await fetchMessages(channelId);
    },
  });
}
