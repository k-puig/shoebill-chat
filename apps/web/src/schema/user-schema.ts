import { z } from "zod";

export const UserSchema = z.object({
  userId: z.string(),
  username: z.string(),
  nickname: z.string(),
  profilePicture: z.string(),
});
