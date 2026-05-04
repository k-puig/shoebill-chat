import { Button, Card } from "@shoebill/ui";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SignOutButton } from "../components/sign-out-button.tsx";
import { useSession } from "../lib/auth.ts";

export const Route = createFileRoute("/")({
	component: Home,
});

function Home() {
	const session = useSession();

	return (
		<main className="mx-auto w-full max-w-md px-6 pt-8 pb-16">
			<Card>
				{session.isLoading ? (
					<p className="text-sm text-neutral-500">loading session…</p>
				) : session.data ? (
					<div className="flex items-start justify-between gap-4">
						<div className="min-w-0">
							<p className="text-[11px] uppercase tracking-wider text-neutral-500">
								Signed in
							</p>
							<p className="mt-2 truncate text-base font-medium text-neutral-100">
								{session.data.user.name}
							</p>
							<p className="truncate text-sm text-neutral-400">
								{session.data.user.email}
							</p>
						</div>
						<SignOutButton />
					</div>
				) : (
					<div className="space-y-5">
						<div>
							<p className="text-[11px] uppercase tracking-wider text-neutral-500">
								Session
							</p>
							<p className="mt-2 text-sm text-neutral-300">
								You're not signed in.
							</p>
						</div>
						<Link to="/auth" className="block">
							<Button className="w-full">Sign in</Button>
						</Link>
					</div>
				)}
			</Card>
		</main>
	);
}
