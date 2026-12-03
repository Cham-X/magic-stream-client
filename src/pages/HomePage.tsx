import { Clapperboard, Search, SearchX } from "lucide-react"
import { useMemo, useState } from "react"
import { EmptyState } from "@/components/common/EmptyState"
import { ErrorState } from "@/components/common/ErrorState"
import { GenreFilter } from "@/components/movies/GenreFilter"
import { HeroBanner } from "@/components/movies/HeroBanner"
import { MovieGrid, MovieGridSkeleton } from "@/components/movies/MovieGrid"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { useGenres, useMovies } from "@/hooks/queries"
import { getErrorMessage } from "@/lib/api"
import { compareByRanking } from "@/lib/ranking"

type SortKey = "ranking" | "title"

export default function HomePage() {
  const movies = useMovies()
  const genres = useGenres()

  const [query, setQuery] = useState("")
  const [genreId, setGenreId] = useState<number | null>(null)
  const [sort, setSort] = useState<SortKey>("ranking")

  const featured = useMemo(() => [...(movies.data ?? [])].sort(compareByRanking)[0], [movies.data])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = (movies.data ?? []).filter(
      (m) =>
        (!q || m.title.toLowerCase().includes(q)) &&
        (genreId === null || m.genre.some((g) => g.genre_id === genreId)),
    )
    return list.sort(sort === "title" ? (a, b) => a.title.localeCompare(b.title) : compareByRanking)
  }, [movies.data, query, genreId, sort])

  const clearFilters = () => {
    setQuery("")
    setGenreId(null)
  }

  return (
    <div className="space-y-8 sm:space-y-10">
      {movies.isPending ? (
        <Skeleton className="h-72 rounded-3xl sm:h-96" />
      ) : (
        featured && <HeroBanner movie={featured} />
      )}

      <section className="space-y-5 sm:space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Browse movies</h2>
            <p className="text-sm text-muted-foreground">
              {movies.data ? `${visible.length} of ${movies.data.length} titles` : "Loading the catalogue…"}
            </p>
          </div>
          <div className="flex gap-2">
            <div className="relative min-w-0 flex-1 md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search titles…"
                aria-label="Search titles"
                className="h-10 pl-9"
              />
            </div>
            <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              <SelectTrigger className="w-32 shrink-0 data-[size=default]:h-10 sm:w-36" aria-label="Sort movies">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ranking">Top ranked</SelectItem>
                <SelectItem value="title">Title A–Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {genres.data && <GenreFilter genres={genres.data} selected={genreId} onChange={setGenreId} />}

        {movies.isPending ? (
          <MovieGridSkeleton />
        ) : movies.isError ? (
          <ErrorState message={getErrorMessage(movies.error)} onRetry={() => void movies.refetch()} />
        ) : movies.data?.length === 0 ? (
          <EmptyState icon={Clapperboard} title="No movies yet" description="Movies added by an admin will appear here." />
        ) : visible.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No matches"
            description="Try a different title or genre."
            action={
              <Button variant="outline" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <MovieGrid movies={visible} />
        )}
      </section>
    </div>
  )
}
