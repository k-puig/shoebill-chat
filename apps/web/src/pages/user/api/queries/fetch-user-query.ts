import { queryOptions } from "@tanstack/react-query";
import { fetchUser } from "@pages/user/api/user-api"


//NOTE: this might be abit over kill in terms of separating.
//      But for now, it might serve as a good starting point
//      inb4 some YANGI dork says some SHADDUP

export async function fetchUserQuery(id: string) {
  return queryOptions({
    queryKey: ["user"],
    queryFn: function () {
      return fetchUser(id)
    }
  })
}