import { Button, Card, Input } from "@shoebill/ui";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SignOutButton } from "../components/sign-out-button.tsx";
import { authClient } from "../lib/api.ts";
import { sessionQueryKey, useSession } from "../lib/auth.ts";

export const Route = createFileRoute("/auth")({
	component: AuthPage,
});

type Mode = "sign-in" | "sign-up";

function AuthPage() {
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const [mode, setMode] = useState<Mode>("sign-in");

	const session = useSession();

	const submit = useMutation({
		mutationFn: async (values: {
			email: string;
			password: string;
			name: string;
		}) => {
			if (mode === "sign-up") {
				const res = await authClient.signUp.email(values);
				if (res.error) throw new Error(res.error.message ?? "Sign-up failed");
				return res.data;
			}
			const res = await authClient.signIn.email({
				email: values.email,
				password: values.password,
			});
			if (res.error) throw new Error(res.error.message ?? "Sign-in failed");
			return res.data;
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: sessionQueryKey });
			navigate({ to: "/" });
		},
	});

	const form = useForm({
		defaultValues: { email: "", password: "", name: "" },
		onSubmit: async ({ value }) => {
			await submit.mutateAsync(value);
		},
	});

	if (session.data) {
		return (
			<main className="mx-auto w-full max-w-md px-6 pt-8 pb-16">
				<Card>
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
				</Card>
			</main>
		);
	}

	return (
		<main className="mx-auto w-full max-w-md px-6 pt-8 pb-16">
			<Card>
				<div className="space-y-5">
					<div>
						<h1 className="text-xl font-semibold tracking-tight">
							{mode === "sign-in" ? "Sign in" : "Create account"}
						</h1>
						<p className="mt-1 text-sm text-neutral-400">
							{mode === "sign-in"
								? "Welcome back."
								: "Get started with Shoebill."}
						</p>
					</div>
					<form
						className="space-y-3"
						onSubmit={(e) => {
							e.preventDefault();
							e.stopPropagation();
							form.handleSubmit();
						}}
					>
						{mode === "sign-up" && (
							<form.Field name="name">
								{(field) => (
									<div className="space-y-1.5">
										<label
											htmlFor={field.name}
											className="block text-xs font-medium text-neutral-300"
										>
											Name
										</label>
										<Input
											id={field.name}
											name={field.name}
											type="text"
											required
											autoComplete="name"
											value={field.state.value}
											onBlur={field.handleBlur}
											onChange={(e) => field.handleChange(e.target.value)}
										/>
									</div>
								)}
							</form.Field>
						)}
						<form.Field name="email">
							{(field) => (
								<div className="space-y-1.5">
									<label
										htmlFor={field.name}
										className="block text-xs font-medium text-neutral-300"
									>
										Email
									</label>
									<Input
										id={field.name}
										name={field.name}
										type="email"
										required
										autoComplete="email"
										value={field.state.value}
										onBlur={field.handleBlur}
										onChange={(e) => field.handleChange(e.target.value)}
									/>
								</div>
							)}
						</form.Field>
						<form.Field name="password">
							{(field) => (
								<div className="space-y-1.5">
									<label
										htmlFor={field.name}
										className="block text-xs font-medium text-neutral-300"
									>
										Password
									</label>
									<Input
										id={field.name}
										name={field.name}
										type="password"
										required
										minLength={8}
										autoComplete={
											mode === "sign-in" ? "current-password" : "new-password"
										}
										value={field.state.value}
										onBlur={field.handleBlur}
										onChange={(e) => field.handleChange(e.target.value)}
									/>
								</div>
							)}
						</form.Field>
						{submit.error && (
							<p className="text-sm text-red-400">{submit.error.message}</p>
						)}
						<form.Subscribe
							selector={(state) => [state.canSubmit, state.isSubmitting]}
						>
							{([canSubmit, isSubmitting]) => (
								<Button
									type="submit"
									className="w-full"
									disabled={!canSubmit || isSubmitting || submit.isPending}
								>
									{isSubmitting || submit.isPending
										? "Working…"
										: mode === "sign-in"
											? "Sign in"
											: "Create account"}
								</Button>
							)}
						</form.Subscribe>
					</form>
					<div className="pt-1 text-center text-xs text-neutral-400">
						<button
							type="button"
							className="hover:text-neutral-200"
							onClick={() =>
								setMode(mode === "sign-in" ? "sign-up" : "sign-in")
							}
						>
							{mode === "sign-in"
								? "Need an account? Sign up"
								: "Have an account? Sign in"}
						</button>
					</div>
				</div>
			</Card>
		</main>
	);
}
