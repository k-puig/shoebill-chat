import { fetchServerChannels } from "../server-sidebar-api";
import { queryOptions } from "@tanstack/react-query";

export function fetchServerChannelsQuery(id: string) {
  return queryOptions({
    queryKey: ["server", id, "channels"],
    queryFn: async function () {
      return await fetchServerChannels(id);
    },
  });
}
