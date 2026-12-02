import { useParams, Link } from "react-router-dom";
import Loading from "../components/Loading";
import { useWallpaper } from "../hooks/useWallpaper";
import { getDownloadUrl } from "../api/wallpapers";

export default function WallpaperDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: wp, isLoading, error } = useWallpaper(id);

  if (isLoading) return <Loading label="Loading wallpaper..." />;
  if (error || !wp) return <div className="py-16 text-center text-red-500">{error?.message || "Wallpaper not found"}</div>;

  return (
    <div className="py-6">
      <Link to="/wallhaven" className="text-sm text-[var(--muted)] hover:text-[var(--text)]">← Back to Wallhaven</Link>
      <div className="mt-4 grid lg:grid-cols-[1fr_320px] gap-6 items-start">
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-2 sm:p-3">
          <img src={wp.fullImage} alt={wp.id} className="w-full h-auto rounded-2xl max-h-[82vh] object-contain bg-black/5 dark:bg-white/5" />
        </div>
        <aside className="bg-[var(--surface)] border border-[var(--border)] rounded-3xl p-5 space-y-5 lg:sticky lg:top-24">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{wp.resolution}</h1>
            <p className="text-sm text-[var(--muted)] capitalize">{wp.category} • {wp.purity}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5"><div className="text-[var(--muted)] text-xs">Views</div><div className="font-semibold">{wp.views.toLocaleString()}</div></div>
            <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5"><div className="text-[var(--muted)] text-xs">Favorites</div><div className="font-semibold">{wp.favorites.toLocaleString()}</div></div>
            <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5"><div className="text-[var(--muted)] text-xs">Size</div><div className="font-semibold">{(wp.fileSize / 1048576).toFixed(2)} MB</div></div>
            <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5"><div className="text-[var(--muted)] text-xs">Type</div><div className="font-semibold uppercase">{wp.fileType.split("/")[1]}</div></div>
          </div>
          <div className="flex flex-wrap gap-2">
            {wp.colors.map((c) => <span key={c} title={c} className="w-7 h-7 rounded-full border border-[var(--border)]" style={{ backgroundColor: c }} />)}
          </div>
          <div className="flex flex-col gap-2">
            <a href={getDownloadUrl(wp.id)} className="px-4 py-3 rounded-2xl bg-[var(--text)] text-[var(--bg)] text-sm font-semibold text-center">Download</a>
            <a href={wp.fullImage} target="_blank" rel="noreferrer" className="px-4 py-3 rounded-2xl border border-[var(--border)] text-sm font-semibold text-center hover:bg-black/5 dark:hover:bg-white/5">Open original</a>
            <a href={wp.url} target="_blank" rel="noreferrer" className="text-sm text-[var(--muted)] underline text-center">View on Wallhaven</a>
          </div>
          {wp.tags.length > 0 && (
            <div>
              <div className="text-xs uppercase tracking-wide text-[var(--muted)] mb-2">Tags</div>
              <div className="flex flex-wrap gap-2">
                {wp.tags.slice(0, 18).map((t) => (
                  <a key={t.id} href={`https://wallhaven.cc/search?q=id%3A${t.id}`} target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded-full bg-black/5 dark:bg-white/5 text-xs hover:text-[var(--accent)]">
                    {t.name}
                  </a>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
