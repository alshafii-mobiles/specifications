import { defineConfig } from "astro/config";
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
  srcDir: "source",
  trailingSlash: "always",
  publicDir: "source/assets",
  devToolbar: { enabled: false },
  site: import.meta.env.PUBLIC_SITE_URL,
  base: import.meta.env.PUBLIC_SITE_BASE,
  integrations: [mdx(), compress()],
  legacy: { collectionsBackwardsCompat: true },
  build: { assets: "_", inlineStylesheets: "never" },
  vite: { build, environments: { client: { build } } },
});
