import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

config({
	path: resolve(dirname(fileURLToPath(import.meta.url)), "../../.env"),
});

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is required for drizzle-kit");

export default defineConfig({
	dialect: "postgresql",
	schema: ["../../services/*/src/schema.ts"],
	out: "./migrations",
	dbCredentials: { url },
	verbose: true,
	strict: true,
});
