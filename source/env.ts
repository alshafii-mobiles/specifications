import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

export const SITE_URL = required("PUBLIC_SITE_URL");
export const SITE_BASE = required("PUBLIC_SITE_BASE");
export const API_URL = required("PUBLIC_API_URL");
export const API_BASE = required("PUBLIC_API_BASE");
