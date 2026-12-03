import { apiGet } from "./client";
import type { PersonalResponse, SearchFilters, SearchResponse, Wallpaper } from "../types/wallpaper";

export function buildSearchParams(filters: SearchFilters): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  return params;
}

export async function searchWallpapers(filters: SearchFilters): Promise<SearchResponse> {
  const params = buildSearchParams(filters);
  const qs = params.toString();
  return apiGet<SearchResponse>(`/api/wallpapers/search${qs ? `?${qs}` : ""}`);
}

export async function getWallpaper(id: string): Promise<Wallpaper> {
  return apiGet<Wallpaper>(`/api/wallpapers/${encodeURIComponent(id)}`);
}

const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined)?.replace(/\/$/, "") || "";

export function getDownloadUrl(id: string): string {
  return `${API_BASE}/api/wallpapers/${encodeURIComponent(id)}/download`;
}

export async function getPersonalWallpapers(params: { type?: "desktop" | "mobile" | "all"; page?: number; limit?: number }): Promise<PersonalResponse> {
  const sp = new URLSearchParams();
  if (params.type) sp.set("type", params.type);
  if (params.page) sp.set("page", String(params.page));
  if (params.limit) sp.set("limit", String(params.limit));
  return apiGet<PersonalResponse>(`/api/personal?${sp.toString()}`);
}
