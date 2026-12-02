import { Link } from "react-router-dom";
import { useInfiniteWallpapers } from "../hooks/useInfiniteWallpapers";
import { usePersonalWallpapers } from "../hooks/usePersonalWallpapers";
import WallpaperGrid from "../components/WallpaperGrid";
import PersonalGrid from "../components/PersonalGrid";
import Loading from "../components/Loading";

function Section({ title, to, children }: { title: string; to: string; children: React.ReactNode }) {
  return (
    <section className="mb-14">
      <div className="flex items-end justify-between mb-5 gap-4">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h2>
        <Link to={to} className="text-sm text-[var(--muted)] hover:text-[var(--text)] underline underline-offset-4">View all</Link>
      </div>
      {children}
    </section>
  );
}

export default function Landing() {
  const wallhaven = useInfiniteWallpapers({ sorting: "date_added", purity: "100", categories: "111" });
  const picks = usePersonalWallpapers("all");

  const wallhavenItems = wallhaven.data?.pages.flatMap((p) => p.data).slice(0, 12) ?? [];
  const pickItems = picks.data?.pages.flatMap((p) => p.data).slice(0, 12) ?? [];

  return (
    <div>
      <section className="py-14 sm:py-20 max-w-4xl">
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--accent)] font-semibold mb-4">Discover. Collect. Set.</p>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05] mb-5">
          Beautiful wallpapers, <span className="text-[var(--muted)]">curated in one place.</span>
        </h1>
        <p className="text-base sm:text-lg text-[var(--muted)] max-w-2xl mb-8">
          Explore trending picks from Wallhaven and a personal collection of hand-picked wallpapers.
        </p>
        <div className="flex gap-3">
          <Link to="/wallhaven" className="px-5 py-3 rounded-2xl bg-[var(--text)] text-[var(--bg)] text-sm font-semibold">Explore Wallhaven</Link>
          <Link to="/my-picks" className="px-5 py-3 rounded-2xl border border-[var(--border)] text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/5">My Picks</Link>
        </div>
      </section>

      <Section title="Fresh from Wallhaven" to="/wallhaven">
        {wallhaven.isLoading ? <Loading /> : <WallpaperGrid wallpapers={wallhavenItems} />}
      </Section>

      <Section title="My Picks" to="/my-picks">
        {picks.isLoading ? <Loading /> : <PersonalGrid wallpapers={pickItems} />}
      </Section>
    </div>
  );
}
