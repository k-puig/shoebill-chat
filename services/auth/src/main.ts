import { BETTER_AUTH_CONFIG } from "./auth-config.ts"
import { betterAuth } from "better-auth"

export const betterAuthAdapter = betterAuth(BETTER_AUTH_CONFIG)