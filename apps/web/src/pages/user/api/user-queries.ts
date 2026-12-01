import { queryOptions } from "@tanstack/react-query";
import { fetchUser } from "@pages/user/api/user-api"

export async function fetchUserQuery(id: string) {
  return queryOptions({
    queryKey: ["user", 'list'],
    queryFn: function () {
      return fetchUser(id)
    }
  })
}