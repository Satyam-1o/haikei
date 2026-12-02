export type WallhavenPurity = "sfw" | "sketchy" | "nsfw";
export type WallhavenCategory = "general" | "anime" | "people";

export interface WallhavenThumbs {
  large: string;
  original: string;
  small: string;
}

export interface WallhavenTag {
  id: number;
  name: string;
  alias: string;
  category_id: number;
  category: string;
  purity: WallhavenPurity;
  created_at: string;
}

export interface WallhavenUploader {
  username: string;
  group: string;
  avatar: Record<string, string>;
}

export interface WallhavenWallpaper {
  id: string;
  url: string;
  short_url: string;
  uploader?: WallhavenUploader;
  views: number;
  favorites: number;
  source: string;
  purity: WallhavenPurity;
  category: WallhavenCategory;
  dimension_x: number;
  dimension_y: number;
  resolution: string;
  ratio: string;
  file_size: number;
  file_type: string;
  created_at: string;
  colors: string[];
  path: string;
  thumbs: WallhavenThumbs;
  tags?: WallhavenTag[];
}

export interface WallhavenSearchResponse {
  data: WallhavenWallpaper[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    query: string | { id: number; tag: string } | null;
    seed: string | null;
  };
}

export interface WallhavenDetailResponse {
  data: WallhavenWallpaper;
}
