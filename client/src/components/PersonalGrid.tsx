import Masonry from "react-masonry-css";
import type { PersonalWallpaper } from "../types/wallpaper";
import PersonalCard from "./PersonalCard";

export default function PersonalGrid({ wallpapers, mobile = false }: { wallpapers: PersonalWallpaper[]; mobile?: boolean }) {
  const cols = mobile ? { default: 5, 1280: 4, 900: 3, 560: 2 } : { default: 4, 1280: 3, 900: 2, 560: 1 };
  return (
    <Masonry breakpointCols={cols} className="masonry-grid" columnClassName="masonry-grid_column">
      {wallpapers.map((wp) => <PersonalCard key={wp.id} wp={wp} />)}
    </Masonry>
  );
}
