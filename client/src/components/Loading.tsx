export default function Loading({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="py-16 flex flex-col items-center gap-3 text-[var(--muted)]">
      <div className="w-8 h-8 rounded-full border-2 border-[var(--border)] border-t-[var(--accent)] animate-spin" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
