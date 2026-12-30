import * as z from "zod";

export const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.url(),
  JWT_SECRET: z.string().min(32),
  VALKEY_PASSWORD: z.string().min(32),
  SHOEBILL_INIT_CODE: z.string().min(12),
  SHOEBILL_DOMAIN: z.hostname(),
});

export interface Config {
  port: number;
  dbUrl: string;
  jwtSecret: string;
  valkeyPassword: string;
  shoebillInitCode: string;
  shoebillDomain: string;
}
