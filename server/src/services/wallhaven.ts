import { env } from "../config/env.js";
import { TtlCache } from "../middleware/cache.js";
import { HttpError } from "../middleware/error.js";
import type { WallhavenDetailResponse, WallhavenSearchResponse, WallhavenWallpaper } from "../types/wallhaven.js";

export interface WallpaperDTO {
  id: string;
  url: string;
  shortUrl: string;
  fullImage: string;
  thumbnail: string;
  thumbs: WallhavenWallpaper["thumbs"];
  purity: WallhavenWallpaper["purity"];
  category: WallhavenWallpaper["category"];
  resolution: string;
  dimensionX: number;
  dimensionY: number;
  ratio: string;
  fileSize: number;
  fileType: string;
  createdAt: string;
  colors: string[];
  views: number;
  favorites: number;
  source: string;
  tags: Array<{ id: number; name: string; purity: string }>;
  uploader?: { username: string; avatar: string };
}

export interface SearchDTO {
  data: WallpaperDTO[];
  meta: WallhavenSearchResponse["meta"];
}

const cache = new TtlCache<unknown>(env.cacheTtlSeconds * 1000);

const ALLOWED_SEARCH_PARAMS = new Set([
  "q", "categories", "purity", "sorting", "order", "topRange", "atleast", "resolutions", "ratios", "colors", "page", "seed",
]);

function toDTO(w: WallhavenWallpaper): WallpaperDTO {
  return {
    id: w.id,
    url: w.url,
    shortUrl: w.short_url,
    fullImage: w.path,
    thumbnail: w.thumbs.large || w.thumbs.original || w.thumbs.small,
    thumbs: w.thumbs,
    purity: w.purity,
    category: w.category,
    resolution: w.resolution,
    dimensionX: w.dimension_x,
    dimensionY: w.dimension_y,
    ratio: w.ratio,
    fileSize: w.file_size,
    fileType: w.file_type,
    createdAt: w.created_at,
    colors: w.colors,
    views: w.views,
    favorites: w.favorites,
    source: w.source,
    tags: (w.tags || []).map((t) => ({ id: t.id, name: t.name, purity: t.purity })),
    uploader: w.uploader
      ? { username: w.uploader.username, avatar: w.uploader.avatar["128px"] || w.uploader.avatar["32px"] || "" }
      : undefined,
  };
}

async function wallhavenFetch<T>(path: string, params: URLSearchParams): Promise<T> {
  const key = `${path}?${params.toString()}`;
  const cached = cache.get(key) as T | undefined;
  if (cached) return cached;

  if (env.wallhavenApiKey) params.set("apikey", env.wallhavenApiKey);
  const url = `${env.wallhavenBaseUrl}${path}?${params.toString()}`;

  const res = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(15000) });

  if (!res.ok) {
    let message = `Wallhaven request failed (${res.status})`;
    try {
      const body = (await res.json()) as { error?: string };
      if (body?.error) message = body.error;
    } catch {}
    throw new HttpError(res.status === 429 ? 429 : res.status >= 500 ? 502 : res.status, message);
  }

  const data = (await res.json()) as T;
  cache.set(key, data);
  return data;
}

export function sanitizeSearchParams(query: Record<string, unknown>): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (!ALLOWED_SEARCH_PARAMS.has(key)) continue;
    if (typeof value !== "string" || !value.trim()) continue;
    params.set(key, value.trim());
  }
  if (!params.has("purity")) params.set("purity", "100");
  if (!params.has("categories")) params.set("categories", "111");
  return params;
}

export async function searchWallpapers(query: Record<string, unknown>): Promise<SearchDTO> {
  const params = sanitizeSearchParams(query);
  const data = await wallhavenFetch<WallhavenSearchResponse>("/search", params);
  return { data: data.data.map(toDTO), meta: data.meta };
}

export async function getWallpaper(id: string): Promise<WallpaperDTO> {
  if (!/^[a-zA-Z0-9]+$/.test(id)) throw new HttpError(400, "Invalid wallpaper id");
  const data = await wallhavenFetch<WallhavenDetailResponse>(`/w/${id}`, new URLSearchParams());
  return toDTO(data.data);
}
