import { useInfiniteQuery } from "@tanstack/react-query";
import { searchWallpapers } from "../api/wallpapers";
import type { SearchFilters } from "../types/wallpaper";

export function useInfiniteWallpapers(filters: Omit<SearchFilters, "page" | "seed">) {
  return useInfiniteQuery({
    queryKey: ["wallpapers-infinite", filters],
    queryFn: ({ pageParam }) => searchWallpapers({ ...filters, page: String(pageParam.page), seed: pageParam.seed }),
    initialPageParam: { page: 1, seed: undefined as string | undefined },
    getNextPageParam: (last) => {
      if (last.meta.current_page >= last.meta.last_page) return undefined;
      return { page: last.meta.current_page + 1, seed: last.meta.seed || undefined };
    },
  });
}
