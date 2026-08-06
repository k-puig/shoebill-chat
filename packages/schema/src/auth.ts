//TODO: this will need a better import path
//      https://docs.deno.com/runtime/fundamentals/workspaces/
import { db } from "./index.ts";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { username } from "better-auth/plugins";
import { betterAuth } from "better-auth";
import { twoFactor } from "better-auth/plugins/two-factor";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    /**
     * this section is intentionally left blank
     * incase you want users to login with a social
     * media location
     * https://better-auth.com/docs/installation
     */
  },
  plugins: [
    username(),
    twoFactor(),
  ],
});
