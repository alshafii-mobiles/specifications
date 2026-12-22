import { defineConfig } from "astro/config";
import compress from "@playform/compress";
import mdx from "@astrojs/mdx";
import { env } from "./env";

const SITE_URL = env.PUBLIC_SITE_URL;
const SITE_BASE = env.PUBLIC_SITE_BASE;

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
