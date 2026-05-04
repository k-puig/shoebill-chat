import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { api } from "../lib/api.ts";

export function Navbar() {
	const health = useQuery({
		queryKey: ["health"],
		queryFn: async () => {
			const { data, error } = await api.healthz.get();
			if (error) throw error;
			return data;
		},
	});

	const dot = health.isLoading
		? "bg-neutral-500"
		: health.error
			? "bg-red-500"
			: "bg-emerald-500";
	const label = health.isLoading
		? "checking"
		: health.error
			? "error"
			: "gateway ok";

	const linkClass = (isActive: boolean) =>
		`px-2 py-1 transition-colors ${
			isActive ? "text-neutral-100" : "text-neutral-400 hover:text-neutral-100"
		}`;

	return (
		<header className="mx-auto w-full max-w-md px-6 pt-8">
			<div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900 px-3 py-2 text-xs shadow-xl shadow-black/40">
				<Link to="/" className="px-1 text-sm font-semibold tracking-tight">
					shoebill
				</Link>
				<nav className="flex items-center gap-1">
					<Link to="/" activeOptions={{ exact: true }}>
						{({ isActive }) => (
							<span className={linkClass(isActive)}>home</span>
						)}
					</Link>
					<Link to="/auth">
						{({ isActive }) => (
							<span className={linkClass(isActive)}>account</span>
						)}
					</Link>
					<span className="ml-2 flex items-center gap-1.5 border-l border-neutral-800 pl-3 text-neutral-500">
						<span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
						<span>{label}</span>
					</span>
				</nav>
			</div>
		</header>
	);
}
