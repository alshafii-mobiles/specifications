import { loadEnv } from "vite";

const mode =
  process.env.NODE_ENV === "production" ? "production" : "development";
export const env = loadEnv(mode, process.cwd(), "");
