import { currentUserRoute } from "@pages/user/user-route.ts";

export function UserPage() {
  const user = currentUserRoute.useLoaderData();

  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-bold">User information</h1>
      <pre className="overflow-auto whitespace-pre-wrap wrap-break-word rounded bg-slate-100 p-4">
        {JSON.stringify(user, null, 2)}
      </pre>
    </main>
  );
}
