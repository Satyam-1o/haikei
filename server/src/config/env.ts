import dotenv from "dotenv";

dotenv.config();

function numberFromEnv(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseOrigins(value: string | undefined, fallback: string): string[] {
  const raw = (value || fallback).split(",").map((s) => s.trim()).filter(Boolean);
  return raw.length ? raw : [fallback];
}

export const env = {
  port: numberFromEnv(process.env.PORT, 4000),
  wallhavenApiKey: process.env.WALLHAVEN_API_KEY?.trim() || "",
  wallhavenBaseUrl: process.env.WALLHAVEN_BASE_URL?.trim() || "https://wallhaven.cc/api/v1",
  clientOrigins: parseOrigins(process.env.CLIENT_ORIGIN, "http://localhost:5173"),
  cacheTtlSeconds: numberFromEnv(process.env.CACHE_TTL_SECONDS, 60),
};
