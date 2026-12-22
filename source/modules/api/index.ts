import { API_BASE, API_URL } from "@app/env";

export const API_ROOT = new URL(
  `${API_BASE!.replace(/^\/+|\/+$/g, "")}/`,
  API_URL!.endsWith("/") ? API_URL : `${API_URL}/`,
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
