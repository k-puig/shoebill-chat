import { type Config, envSchema } from "./schema";

export function loadConfig(
  source: NodeJS.ProcessEnv = process.env,
): Readonly<Config> {
  const parsed = envSchema.safeParse(source);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join(".")}: ${i.message}`)
      .join("\n");
    throw new Error(`Invalid configuration:\n${issues}`);
  }

  const e = parsed.data;
  return Object.freeze({
    port: e.PORT,
    dbUrl: e.DATABASE_URL,
    jwtSecret: e.JWT_SECRET,
    valkeyPassword: e.VALKEY_PASSWORD,
    shoebillInitCode: e.SHOEBILL_INIT_CODE,
    shoebillDomain: e.SHOEBILL_DOMAIN,
  });
}
