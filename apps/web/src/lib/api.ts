import { createApi, createBetterAuthClient } from "@shoebill/api-client";

const baseUrl = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export const api = createApi(baseUrl);
export const authClient = createBetterAuthClient(baseUrl);
