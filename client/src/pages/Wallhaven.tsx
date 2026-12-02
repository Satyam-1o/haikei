import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import WallpaperGrid from "../components/WallpaperGrid";
import SearchFilters from "../components/SearchFilters";
import Loading from "../components/Loading";
import { useInfiniteWallpapers } from "../hooks/useInfiniteWallpapers";
import { useInView } from "../hooks/useInView";

export default function Wallhaven() {
  const [params, setParams] = useSearchParams();
  const [qInput, setQInput] = useState(params.get("q") || "");
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: "600px" });

  useEffect(() => { setQInput(params.get("q") || ""); }, [params]);

  const filters = useMemo(() => ({
    q: params.get("q") || undefined,
    sorting: params.get("sorting") || "date_added",
    topRange: params.get("sorting") === "toplist" ? (params.get("topRange") || "1M") : undefined,
    purity: "100",
    categories: "111",
  }), [params]);

  const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteWallpapers(filters);
  const items = data?.pages.flatMap((p) => p.data) ?? [];
  const total = data?.pages[0]?.meta.total;

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v); else next.delete(k);
    }
    setParams(next);
  };

  return (
    <div>
      <div className="py-8 sm:py-10">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-2">Wallhaven</h1>
        <p className="text-[var(--muted)] text-sm sm:text-base">Browse wallpapers sourced directly from Wallhaven. Scroll to load more.</p>
      </div>

      <SearchFilters
        q={qInput}
        sorting={filters.sorting || "date_added"}
        topRange={params.get("topRange") || "1M"}
        onQChange={setQInput}
        onSortingChange={(v) => update({ sorting: v, topRange: v === "toplist" ? (params.get("topRange") || "1M") : undefined })}
        onTopRangeChange={(v) => update({ topRange: v })}
        onSubmit={() => update({ q: qInput.trim() || undefined })}
      />

      {typeof total === "number" && <div className="text-sm text-[var(--muted)] mb-5">{total.toLocaleString()} wallpapers</div>}
      {isLoading && <Loading label="Loading wallpapers..." />}
      {error && <div className="py-10 text-red-500 text-sm">{error.message}</div>}
      {!isLoading && !error && <WallpaperGrid wallpapers={items} />}

      <div ref={ref} className="py-8 flex justify-center">
        {isFetchingNextPage && <Loading label="Loading more..." />}
        {!hasNextPage && items.length > 0 && <p className="text-sm text-[var(--muted)]">You've reached the end.</p>}
      </div>
    </div>
  );
}
