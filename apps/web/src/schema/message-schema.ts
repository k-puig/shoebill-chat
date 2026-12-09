import { z } from "zod";

export const MessageSchema = z.object({
  messageId: z.string(),
  senderId: z.string(),
  channelId: z.string(),
  message: z.string(),
  //TODO: change to regex string array if present,
  //      where regex checks the correct url location.
  media: z.string().array().default([]),
  sentAt: z.date(),
  modifiedAt: z.date().optional()
})