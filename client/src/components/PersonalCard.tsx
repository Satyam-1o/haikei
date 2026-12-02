import type { PersonalWallpaper } from "../types/wallpaper";

export default function PersonalCard({ wp }: { wp: PersonalWallpaper }) {
  return (
    <a
      href={wp.imageUrl}
      target="_blank"
      rel="noreferrer"
      className="group block rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)] hover:shadow-lg transition-shadow"
    >
      <img
        loading="lazy"
        src={wp.thumbnailUrl || wp.imageUrl}
        alt={wp.title}
        className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <div className="px-3 py-2 flex items-center justify-between text-xs text-[var(--muted)]">
        <span className="truncate pr-2">{wp.title}</span>
        <span className="uppercase shrink-0">{wp.type}</span>
      </div>
    </a>
  );
}
