import { fileURLToPath, URL } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    watch: {
     usePolling: true, 
    }
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@pages": fileURLToPath(new URL("./src/pages", import.meta.url)),
      "@global": fileURLToPath(new URL("./src/global", import.meta.url)),
      "@lib": fileURLToPath(new URL("./src/lib", import.meta.url)),
      "@schema": fileURLToPath(new URL("./src/schema", import.meta.url)),
      "@query": fileURLToPath(new URL("./src/query.ts", import.meta.url)),
      "@router": fileURLToPath(new URL("./src/router.ts", import.meta.url)),
    },
  },
});
