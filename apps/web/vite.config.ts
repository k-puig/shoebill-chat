import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@pages": fileURLToPath(new URL("./src/pages", import.meta.url)),
      "@global": fileURLToPath(new URL("./src/global", import.meta.url)),
      "@router": fileURLToPath(new URL("./src/root-route.ts", import.meta.url)),
    },
  },
});
