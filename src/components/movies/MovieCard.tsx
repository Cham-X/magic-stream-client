import { Play } from "lucide-react"
import { Link } from "react-router-dom"
import { Poster } from "@/components/movies/Poster"
import { RankingBadge } from "@/components/movies/RankingBadge"
import type { Movie } from "@/types"

export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link
      to={`/movie/${movie.imdb_id}`}
      className="group relative block overflow-hidden rounded-xl bg-card ring-1 ring-white/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20 hover:ring-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative overflow-hidden">
        <Poster
          src={movie.poster_path}
          alt={`${movie.title} poster`}
          className="transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />

        <RankingBadge ranking={movie.ranking} className="absolute left-2 top-2 bg-black/70 shadow-lg sm:left-3 sm:top-3" />

        <span className="absolute inset-0 grid place-items-center opacity-0 transition duration-300 group-hover:opacity-100">
          <span className="grid size-14 place-items-center rounded-full bg-primary/90 text-primary-foreground shadow-xl shadow-primary/40">
            <Play className="ml-0.5 size-6 fill-current" />
          </span>
        </span>

        <div className="absolute inset-x-0 bottom-0 space-y-1 p-3 sm:space-y-1.5 sm:p-4">
          <h3 className="line-clamp-2 text-sm font-semibold leading-tight text-white sm:text-base">{movie.title}</h3>
          <p className="line-clamp-1 text-xs text-white/70">
            {movie.genre.map((g) => g.genre_name).join(" • ")}
          </p>
        </div>
      </div>
    </Link>
  )
}
