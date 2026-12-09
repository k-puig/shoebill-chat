import { MessageSchema } from "@schema/message-schema";

export async function fetchMessages(channelId: string) {
  //TODO: this backend feature has yet to be done,
  //      just placeholder stuff for now
  const response = await fetch(`/api/v1/channel/${encodeURIComponent(channelId)}`);

  if (!response.ok) {
    throw new Error(
      `Seems like we had trouble finding the commontion. (${response.status})`,
    );
  }

  const user = await MessageSchema.safeParseAsync(await response.json());

  if (!user.success) {
    throw new Error(`ERROR 422: we found some storks talking`);
  }

  return user.data;
}