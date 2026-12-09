import type { FetchUserResponse } from "@pages/user/api/rest-dto/responses/fetch-user-response";

export function UserInformation(userInformation: FetchUserResponse) {
  return (
    <div className="flex w-80 h-100 flex-col items-center gap-4 rounded-sm bg-amber-950 p-6 text-center text-white">
      <img
        src={userInformation.profilePicture}
        alt="User profile picture"
        className="h-64 w-64 rounded-full object-cover"
      />

      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">{userInformation.nickname}</h1>
        <p className="text-sm text-amber-200">@{userInformation.username}</p>
      </div>
    </div>
  );
}
