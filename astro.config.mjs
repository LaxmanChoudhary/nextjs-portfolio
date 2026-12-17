import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { loadEnv } from "vite";

const { PUBLIC_SITE_URL } = loadEnv(
  process.env.NODE_ENV ?? "development",
  process.cwd(),
  "",
);

/** @type {import('astro/config').AstroUserConfig} */
export default defineConfig({
  site: PUBLIC_SITE_URL || "http://localhost:4321",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
