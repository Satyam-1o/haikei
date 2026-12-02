import personalData from "../data/personal-wallpapers.json" with { type: "json" };

export interface PersonalWallpaper {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  thumbnailUrl: string;
  createdAt: string | null;
  type: "desktop" | "mobile";
}

type Raw = { id: string; title: string; description: string; imageUrl: string; thumbnailUrl: string; createdAt: string | null };

const data = personalData as { wallpaperData: Raw[]; mobileWallpaperData: Raw[] };

const desktop: PersonalWallpaper[] = data.wallpaperData.map((w) => ({ ...w, type: "desktop" as const }));
const mobile: PersonalWallpaper[] = data.mobileWallpaperData.map((w) => ({ ...w, type: "mobile" as const }));
const all: PersonalWallpaper[] = [...desktop, ...mobile].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));

export function listPersonal(opts: { type?: "desktop" | "mobile" | "all"; page: number; limit: number }) {
  const src = opts.type === "desktop" ? desktop : opts.type === "mobile" ? mobile : all;
  const start = (opts.page - 1) * opts.limit;
  const items = src.slice(start, start + opts.limit);
  return {
    data: items,
    meta: {
      page: opts.page,
      limit: opts.limit,
      total: src.length,
      hasMore: start + opts.limit < src.length,
    },
  };
}

export function getPersonal(id: string): PersonalWallpaper | undefined {
  return all.find((w) => w.id === id);
}
