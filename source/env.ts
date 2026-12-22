import { envField } from "astro/config";
import { loadEnv } from "vite";

// CONFIG-ONLY (imported by astro.config.ts). Runs in Node before Vite, so
// "astro:env/client" must NOT be imported here — it exists only in app source
// and is generated from this very schema.

const mode = process.env.NODE_ENV ?? "production";
const loaded = loadEnv(mode, process.cwd(), "");

// loadEnv doesn't touch process.env; write back so the config, astro:env
// validation, and the client build all see the same values in dev AND build.
for (const [key, value] of Object.entries(loaded)) {
  if (process.env[key] === undefined) process.env[key] = value;
}

export const schema = {
  PUBLIC_SITE_URL: envField.string({ context: "client", access: "public" }),
  PUBLIC_SITE_BASE: envField.string({ context: "client", access: "public" }),
  PUBLIC_API_URL: envField.string({ context: "client", access: "public" }),
  PUBLIC_API_BASE: envField.string({ context: "client", access: "public" }),
};
