import Masonry from "react-masonry-css";
import type { Wallpaper } from "../types/wallpaper";
import WallpaperCard from "./WallpaperCard";

export default function WallpaperGrid({ wallpapers }: { wallpapers: Wallpaper[] }) {
  return (
    <Masonry breakpointCols={{ default: 4, 1280: 3, 900: 2, 560: 1 }} className="masonry-grid" columnClassName="masonry-grid_column">
      {wallpapers.map((wp) => <WallpaperCard key={wp.id} wallpaper={wp} />)}
    </Masonry>
  );
}
