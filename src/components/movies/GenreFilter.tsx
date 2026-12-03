import { cn } from "@/lib/utils"
import type { Genre } from "@/types"

interface GenreFilterProps {
  genres: Genre[]
  selected: number | null
  onChange: (genreId: number | null) => void
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition",
        active
          ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/30"
          : "border-border bg-card/60 text-muted-foreground hover:border-primary/50 hover:text-foreground",
      )}
    >
      {children}
    </button>
  )
}

/** Horizontal, scrollable row of genre chips with an "All" option. */
export function GenreFilter({ genres, selected, onChange }: GenreFilterProps) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
      <Chip active={selected === null} onClick={() => onChange(null)}>
        All
      </Chip>
      {genres.map((g) => (
        <Chip key={g.genre_id} active={selected === g.genre_id} onClick={() => onChange(g.genre_id)}>
          {g.genre_name}
        </Chip>
      ))}
    </div>
  )
}
