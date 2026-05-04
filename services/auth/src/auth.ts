import { db } from "@shoebill/db/client";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import * as authSchema from "./schema.ts";

const secret = process.env.BETTER_AUTH_SECRET;
if (!secret) throw new Error("BETTER_AUTH_SECRET is required");

export const auth = betterAuth({
	secret,
	baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:4000",
	basePath: "/auth",
	trustedOrigins: process.env.WEB_ORIGIN
		? [process.env.WEB_ORIGIN]
		: ["http://localhost:3000"],
	database: drizzleAdapter(db, {
		provider: "pg",
		schema: {
			user: authSchema.user,
			session: authSchema.session,
			account: authSchema.account,
			verification: authSchema.verification,
		},
	}),
	emailAndPassword: {
		enabled: true,
	},
});

export type Auth = typeof auth;
