import { BETTER_AUTH_CONFIG } from "./auth-config.ts";
import { betterAuth } from "better-auth";

//TODO: this is servicable but it needs to be applied to a gateway.
//      We'll get there when we get there
export const betterAuthAdapter = betterAuth(BETTER_AUTH_CONFIG);
