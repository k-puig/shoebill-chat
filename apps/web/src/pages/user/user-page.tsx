import { Error } from "@global/components/custom/error/error";
import { Loading } from "@global/components/custom/loading/loading";
import { fetchUserQuery } from "@pages/user/api/queries/fetch-user-query";
import { currentUserRoute } from "@pages/user/user-route";
import { useQuery } from "@tanstack/react-query";

import { UserInformation } from "./components/user-information";

export function UserProfilePage() {
  const { id } = currentUserRoute.useParams();
  const { status, data, error } = useQuery(fetchUserQuery(id));

  return (
    <main className="min-h-screen flex justify-center">
      <div className="flex flex-col items-center gap-4 text-center">
        {status === "pending" ? (
          <Loading />
        ) : status === "error" ? (
          <Error error={error} />
        ) : (
          <>
            <UserInformation {...data} />
          </>
        )}
      </div>
    </main>
  );
}
