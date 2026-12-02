import { useQuery } from "@tanstack/react-query";
import { getWallpaper } from "../api/wallpapers";

export function useWallpaper(id: string | undefined) {
  return useQuery({
    queryKey: ["wallpaper", id],
    queryFn: () => getWallpaper(id!),
    enabled: !!id,
  });
}
