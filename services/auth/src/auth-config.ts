//TODO: this will need a better import path
//      https://docs.deno.com/runtime/fundamentals/workspaces/
import { db } from "../../../packages/drizzle/src/index.ts"
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { username } from "better-auth/plugins"

export const BETTER_AUTH_CONFIG = {
    database: drizzleAdapter(db,{
        provider: "pg"
    }), 
    emailAndPassword: {
        enabled: true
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
        username()
    ]
}