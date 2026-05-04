import { Elysia, t } from "elysia";
import { auth } from "./auth.ts";

const SignUpBody = t.Object({
	email: t.String({ format: "email" }),
	password: t.String({ minLength: 8, maxLength: 128 }),
	name: t.String({ minLength: 1, maxLength: 100 }),
});

const SignInBody = t.Object({
	email: t.String({ format: "email" }),
	password: t.String({ minLength: 8, maxLength: 128 }),
	rememberMe: t.Optional(t.Boolean()),
});

const PublicUser = t.Object({
	id: t.String(),
	email: t.String(),
	name: t.String(),
	emailVerified: t.Boolean(),
	image: t.Nullable(t.Optional(t.String())),
});

const SessionEnvelope = t.Object({
	session: t.Nullable(
		t.Object({
			id: t.String(),
			expiresAt: t.Union([t.Date(), t.String()]),
			user: PublicUser,
		}),
	),
});

export const authPlugin = new Elysia({ name: "auth", prefix: "/auth" })
	.get(
		"/me",
		async ({ request }) => {
			const result = await auth.api.getSession({ headers: request.headers });
			if (!result) return { session: null };
			return {
				session: {
					id: result.session.id,
					expiresAt: result.session.expiresAt,
					user: {
						id: result.user.id,
						email: result.user.email,
						name: result.user.name,
						emailVerified: result.user.emailVerified,
						image: result.user.image ?? null,
					},
				},
			};
		},
		{
			response: SessionEnvelope,
			detail: { tags: ["auth"], summary: "Get the current session" },
		},
	)
	.post(
		"/sign-up/email",
		({ body, request }) =>
			auth.api.signUpEmail({
				body,
				headers: request.headers,
				asResponse: true,
			}),
		{
			body: SignUpBody,
			detail: {
				tags: ["auth"],
				summary: "Create an account with email and password",
			},
		},
	)
	.post(
		"/sign-in/email",
		({ body, request }) =>
			auth.api.signInEmail({
				body,
				headers: request.headers,
				asResponse: true,
			}),
		{
			body: SignInBody,
			detail: {
				tags: ["auth"],
				summary: "Sign in with email and password",
			},
		},
	)
	.post(
		"/sign-out",
		({ request }) =>
			auth.api.signOut({ headers: request.headers, asResponse: true }),
		{
			detail: { tags: ["auth"], summary: "Sign out the current session" },
		},
	)
	.all("/*", ({ request }) => auth.handler(request), {
		detail: { hide: true },
	});
