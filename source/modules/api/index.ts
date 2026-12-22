import { PUBLIC_API_BASE, PUBLIC_API_URL } from "astro:env/client";

export const API_ROOT = new URL(
  `${PUBLIC_API_BASE!.replace(/^\/+|\/+$/g, "")}/`,
  PUBLIC_API_URL!.endsWith("/") ? PUBLIC_API_URL : `${PUBLIC_API_URL}/`,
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
