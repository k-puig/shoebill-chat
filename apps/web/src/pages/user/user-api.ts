import type { FetchUserResponse } from "./rest-dto/responses/fetch-user-response.ts";

export async function fetchUser(id: string): Promise<FetchUserResponse> {
  const response = await fetch(`/api/v1/user/${encodeURIComponent(id)}`);

  if (!response.ok) {
    throw new Error(`Oops, looks like the flock is missing one. (${response.status})`);
  }

  return response.json();
}
