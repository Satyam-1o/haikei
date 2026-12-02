import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PersonalGrid from "../components/PersonalGrid";
import Loading from "../components/Loading";
import { usePersonalWallpapers } from "../hooks/usePersonalWallpapers";
import { useInView } from "../hooks/useInView";

const TYPES = [
  { id: "all", label: "All" },
  { id: "desktop", label: "Desktop" },
  { id: "mobile", label: "Mobile" },
] as const;

export default function MyPicks() {
  const [params, setParams] = useSearchParams();
  const type = (TYPES.find((t) => t.id === params.get("type"))?.id || "all") as "all" | "desktop" | "mobile";
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: "600px" });
  const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } = usePersonalWallpapers(type);
  const items = data?.pages.flatMap((p) => p.data) ?? [];
  const total = data?.pages[0]?.meta.total;

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <div>
      <div className="py-8 sm:py-10">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-2">My Picks</h1>
        <p className="text-[var(--muted)] text-sm sm:text-base">Personal wallpaper collection, stored locally in the app.</p>
      </div>

      <div className="flex gap-2 mb-6">
        {TYPES.map((t) => (
          <button
            key={t.id}
            onClick={() => setParams(t.id === "all" ? {} : { type: t.id })}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
              type === t.id ? "bg-[var(--text)] text-[var(--bg)] border-[var(--text)]" : "border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)]"
            }`}
          >
            {t.label}
          </button>
        ))}
        {typeof total === "number" && <span className="ml-auto text-sm text-[var(--muted)] self-center">{total} wallpapers</span>}
      </div>

      {isLoading && <Loading label="Loading picks..." />}
      {error && <div className="py-10 text-red-500 text-sm">{error.message}</div>}
      {!isLoading && !error && <PersonalGrid wallpapers={items} mobile={type === "mobile"} />}

      <div ref={ref} className="py-8 flex justify-center">
        {isFetchingNextPage && <Loading label="Loading more..." />}
        {!hasNextPage && items.length > 0 && <p className="text-sm text-[var(--muted)]">You've reached the end.</p>}
      </div>
    </div>
  );
}
