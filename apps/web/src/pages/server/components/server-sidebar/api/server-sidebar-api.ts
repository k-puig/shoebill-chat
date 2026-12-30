import { ServerChannelsSchema } from "@schema/server-channels-schema";
import type { FetchServerChannelsResponse } from "./rest-dto/responses/fetch-server-channels-response";

export async function fetchServerChannels(id: string): Promise<FetchServerChannelsResponse> {
  //TODO: this might change in the future so double check this
  const response = await fetch(`/api/v1/server/${encodeURIComponent(id)}/channels`);

  if (!response.ok) {
    throw new Error(
      `Oops, looks like the flock is missing one. (${response.status})`,
    );
  }

  const channels = await ServerChannelsSchema.safeParseAsync(await response.json());

  if (!channels.success) {
    throw new Error(`ERROR 422: incoming information from backend is invalid`);
  }

  return channels.data;
}
