import { env } from "@app/env";

export const API_URL = env.PUBLIC_API_URL;
export const API_BASE = env.PUBLIC_API_BASE;

if (!API_URL) throw new Error("API_URL is not set");
if (!API_BASE) throw new Error("API_BASE is not set");

export const API_ROOT = new URL(
  `${API_BASE.replace(/^\/+|\/+$/g, "")}/`,
  API_URL.endsWith("/") ? API_URL : `${API_URL}/`,
);

export async function Json<T>(path: string, options?: RequestInit): Promise<T> {
  const url = new URL(path.replace(/^\/+/, ""), API_ROOT);
  const res = await fetch(url, options);

  if (!res.ok)
    throw new Error(
      `API request failed (${res.status} ${res.statusText}): ${url}`,
    );

  return (await res.json()) as T;
}
