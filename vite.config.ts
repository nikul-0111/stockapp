import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Proxy /api calls to the Node backend during local development so the
// frontend never needs to hardcode a backend origin in fetch/axios calls.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});
