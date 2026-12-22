import { defineConfig } from "astro/config";
import compress from "@playform/compress";
import mdx from "@astrojs/mdx";

const SITE_URL = import.meta.env.PUBLIC_SITE_URL;
const SITE_BASE = import.meta.env.PUBLIC_SITE_BASE;

if (!SITE_URL) throw new Error("PUBLIC_SITE_URL is not set");
if (!SITE_BASE) throw new Error("PUBLIC_SITE_BASE is not set");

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
  site: SITE_URL,
  base: SITE_BASE,
  integrations: [mdx(), compress()],
  legacy: { collectionsBackwardsCompat: true },
  build: { assets: "_", inlineStylesheets: "never" },
  vite: { build, environments: { client: { build } } },
});
