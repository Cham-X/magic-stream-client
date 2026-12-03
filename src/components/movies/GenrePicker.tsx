import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Genre } from "@/types"

interface GenrePickerProps {
  genres: Genre[]
  value: Genre[]
  onChange: (value: Genre[]) => void
  disabled?: boolean
}

/** Multi-select genre chips, used in the register and add-movie forms. */
export function GenrePicker({ genres, value, onChange, disabled }: GenrePickerProps) {
  const selectedIds = new Set(value.map((g) => g.genre_id))

  const toggle = (genre: Genre) => {
    onChange(
      selectedIds.has(genre.genre_id)
        ? value.filter((g) => g.genre_id !== genre.genre_id)
        : [...value, genre],
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genre) => {
        const active = selectedIds.has(genre.genre_id)
        return (
          <button
            key={genre.genre_id}
            type="button"
            disabled={disabled}
            aria-pressed={active}
            onClick={() => toggle(genre)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition disabled:opacity-50",
              active
                ? "border-primary bg-primary/15 text-foreground"
                : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
            )}
          >
            {active && <Check className="size-3.5 text-primary" />}
            {genre.genre_name}
          </button>
        )
      })}
    </div>
  )
}
