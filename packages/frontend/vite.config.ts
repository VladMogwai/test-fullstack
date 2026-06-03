import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Note: there is no proxy configured here. The frontend calls the backend
    // directly at http://localhost:3001 and the backend enables CORS.
    // Configuring a dev proxy is one possible improvement — be ready to discuss it.
  },
});
