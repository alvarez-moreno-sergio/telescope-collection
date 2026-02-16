import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: ["telescope-collection.alvarezmorenosergio.com"],
    proxy: {
      "/api": "http://server:5050"
    }
  },
  build: {
    rollupOptions: {
      input: {
        main: '/index.html',
      },
    },
  },
});
