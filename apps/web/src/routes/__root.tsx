import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { Navbar } from "../components/navbar.tsx";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
	{
		component: RootComponent,
	},
);

function RootComponent() {
	return (
		<div className="min-h-screen bg-neutral-950 text-neutral-100">
			<Navbar />
			<Outlet />
		</div>
	);
}
