import { MovieCard } from "@/components/movies/MovieCard"
import { Skeleton } from "@/components/ui/skeleton"
import type { Movie } from "@/types"

const GRID = "grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5"

export function MovieGrid({ movies }: { movies: Movie[] }) {
  return (
    <div className={GRID}>
      {movies.map((movie) => (
        <MovieCard key={movie.imdb_id} movie={movie} />
      ))}
    </div>
  )
}

export function MovieGridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className={GRID}>
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} className="aspect-[2/3] rounded-xl" />
      ))}
    </div>
  )
}
