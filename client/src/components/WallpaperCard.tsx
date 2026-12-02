import { Link } from "react-router-dom";
import type { Wallpaper } from "../types/wallpaper";

export default function WallpaperCard({ wallpaper }: { wallpaper: Wallpaper }) {
  return (
    <Link to={`/wallpapers/${wallpaper.id}`} className="group block rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)] hover:shadow-lg transition-shadow">
      <div className="relative overflow-hidden">
        <img
          loading="lazy"
          src={wallpaper.thumbs.large || wallpaper.thumbnail}
          alt={wallpaper.id}
          className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center justify-between text-white text-xs">
            <span>{wallpaper.resolution}</span>
            <span>{wallpaper.favorites} ♥</span>
          </div>
        </div>
      </div>
      <div className="px-3 py-2 flex items-center justify-between text-xs text-[var(--muted)]">
        <span className="uppercase tracking-wide">{wallpaper.category}</span>
        <span>{wallpaper.views.toLocaleString()} views</span>
      </div>
    </Link>
  );
}
