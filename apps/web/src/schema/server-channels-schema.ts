import { z } from "zod";

//TODO: ask kevin if there must be an expansion on this.
//      For now, assume these are just names of text/voice
//      channels
export const ServerChannelsSchema = z.object({
  textChannels: z.array(z.string()),
  voiceChannels: z.array(z.string())
})