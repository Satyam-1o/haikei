export type Purity = "sfw" | "sketchy" | "nsfw";
export type Category = "general" | "anime" | "people";

export interface WallpaperTag {
  id: number;
  name: string;
  purity: Purity;
}

export interface Wallpaper {
  id: string;
  url: string;
  shortUrl: string;
  fullImage: string;
  thumbnail: string;
  thumbs: { small: string; large: string; original: string };
  purity: Purity;
  category: Category;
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
  tags: WallpaperTag[];
  uploader?: { username: string; avatar: string };
}

export interface SearchMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  query: string | { id: number; tag: string } | null;
  seed: string | null;
}

export interface SearchResponse {
  data: Wallpaper[];
  meta: SearchMeta;
}

export interface SearchFilters {
  q?: string;
  categories?: string;
  purity?: string;
  sorting?: string;
  order?: string;
  topRange?: string;
  atleast?: string;
  ratios?: string;
  colors?: string;
  page?: string;
  seed?: string;
}

export interface PersonalWallpaper {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  thumbnailUrl: string;
  createdAt: string | null;
  type: "desktop" | "mobile";
}

export interface PersonalResponse {
  data: PersonalWallpaper[];
  meta: { page: number; limit: number; total: number; hasMore: boolean };
}
