import { SORT_OPTIONS, TOP_RANGE_OPTIONS } from "../lib/constants";

interface Props {
  q: string;
  sorting: string;
  topRange: string;
  onQChange: (v: string) => void;
  onSortingChange: (v: string) => void;
  onTopRangeChange: (v: string) => void;
  onSubmit: () => void;
}

export default function SearchFilters(props: Props) {
  const { q, sorting, topRange, onQChange, onSortingChange, onTopRangeChange, onSubmit } = props;
  return (
    <form
      className="flex flex-col sm:flex-row gap-3 mb-6"
      onSubmit={(e) => { e.preventDefault(); onSubmit(); }}
    >
      <input
        value={q}
        onChange={(e) => onQChange(e.target.value)}
        placeholder="Search Wallhaven... (tag, @user, like:id)"
        className="flex-1 px-4 py-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-sm outline-none focus:border-[var(--accent)]"
      />
      <select
        value={sorting}
        onChange={(e) => onSortingChange(e.target.value)}
        className="px-4 py-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-sm"
      >
        {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {sorting === "toplist" && (
        <select
          value={topRange}
          onChange={(e) => onTopRangeChange(e.target.value)}
          className="px-4 py-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-sm"
        >
          {TOP_RANGE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      )}
      <button type="submit" className="px-5 py-3 rounded-2xl bg-[var(--text)] text-[var(--bg)] text-sm font-semibold hover:opacity-90">
        Search
      </button>
    </form>
  );
}
