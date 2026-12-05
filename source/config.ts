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
  base: "/specifications/",
  site: "https://alshafii-mobiles.github.io",

  srcDir: "source",
  publicDir: "source/assets",

  trailingSlash: "always",
  integrations: [mdx(), compress()],
  devToolbar: { enabled: false },
  legacy: { collectionsBackwardsCompat: true },
  build: { assets: "_", inlineStylesheets: "never" },
  vite: { build, environments: { client: { build } } },
});
