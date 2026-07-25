export const BETTER_AUTH_CONFIG = {
    database: drizzleAdapter(db,{
        provider: "pg"
    }),
    emailAndPassword: {
        enabled: true
    },
    socialProviders: {
        //
    }
}