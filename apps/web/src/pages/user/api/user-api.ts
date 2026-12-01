import type { FetchUserResponse } from "./rest-dto/responses/fetch-user-response.ts";
import { UserSchema } from "@schema/user-schema.ts"

export async function fetchUser(id: string): Promise<FetchUserResponse> {
  const response = await fetch(`/api/v1/user/${encodeURIComponent(id)}`);

  if (!response.ok) {
    throw new Error(`Oops, looks like the flock is missing one. (${response.status})`);
  }

  const user = await UserSchema.safeParseAsync(response.json())

  if (!user.success) {
    throw new Error(`Hm, this isn't a shoebill`)
  }

  return user.data;
}
