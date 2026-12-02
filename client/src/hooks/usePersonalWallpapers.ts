import { useInfiniteQuery } from "@tanstack/react-query";
import { getPersonalWallpapers } from "../api/wallpapers";

export function usePersonalWallpapers(type: "desktop" | "mobile" | "all") {
  return useInfiniteQuery({
    queryKey: ["personal", type],
    queryFn: ({ pageParam }) => getPersonalWallpapers({ type, page: pageParam, limit: 24 }),
    initialPageParam: 1,
    getNextPageParam: (last) => (last.meta.hasMore ? last.meta.page + 1 : undefined),
  });
}
