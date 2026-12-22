import { defineConfig } from "astro/config";
import { SITE_BASE, SITE_URL } from "./env";
import compress from "@playform/compress";
import mdx from "@astrojs/mdx";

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
  site: SITE_URL,
  base: SITE_BASE,
  srcDir: "source",
  trailingSlash: "always",
  publicDir: "source/assets",
  devToolbar: { enabled: false },
  integrations: [mdx(), compress()],
  legacy: { collectionsBackwardsCompat: true },
  build: { assets: "_", inlineStylesheets: "never" },
  vite: { build, environments: { client: { build } } },
});
