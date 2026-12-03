import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "/" so pages like /experience/it-support load the site's files from the root.
// vercel.json sends those page addresses to index.html.
export default defineConfig({
  base: "/",
  plugins: [react()],
});
