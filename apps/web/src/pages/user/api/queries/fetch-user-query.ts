import { fetchUser } from "@pages/user/api/user-api";
import { queryOptions } from "@tanstack/react-query";

//NOTE: this might be abit over kill in terms of separating.
//      But for now, it might serve as a good starting point
//      inb4 some YANGI dork says something... SHADDUP

export function fetchUserQuery(id: string) {
  return queryOptions({
    queryKey: ["user", id],
    queryFn: async function () {
      return await fetchUser(id);
    },
  });
}
