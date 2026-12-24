import { defineConfig } from "astro/config";
import compress from "@playform/compress";
import { schema } from "./env";
import mdx from "@astrojs/mdx";

import tailwindcss from "@tailwindcss/vite";

const build = {
  assetsInlineLimit: 0,
  rollupOptions: {
    output: {
      entryFileNames: "_/js/[hash].js",
      chunkFileNames: "_/js/[hash].js",
      assetFileNames: "_/[ext]/[hash][extname]",
    },
  },
};

export default defineConfig({
  env: { schema },
  srcDir: "source",
  trailingSlash: "always",
  publicDir: "source/assets",
  devToolbar: { enabled: false },
  integrations: [mdx(), compress()],
  prerenderConflictBehavior: "warn",
  site: process.env.PUBLIC_SITE_URL,
  base: process.env.PUBLIC_SITE_BASE,
  legacy: { collectionsBackwardsCompat: true },
  build: { assets: "_", inlineStylesheets: "never" },
  vite: {
    build,
    plugins: [tailwindcss()],
    environments: { client: { build } },
  },
});
