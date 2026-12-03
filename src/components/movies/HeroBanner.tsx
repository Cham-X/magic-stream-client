import { Info, Play } from "lucide-react"
import { Link } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Poster } from "@/components/movies/Poster"
import { RankingBadge } from "@/components/movies/RankingBadge"
import type { Movie } from "@/types"

/** Large featured-movie banner with the poster blurred behind it. */
export function HeroBanner({ movie }: { movie: Movie }) {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border bg-card">
      <img
        src={movie.poster_path}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 size-full scale-110 object-cover opacity-40 blur-2xl"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/90 to-background/40" />

      <div className="grid items-center gap-8 p-5 sm:p-10 md:grid-cols-[1fr_auto] lg:p-14">
        <div className="max-w-2xl space-y-4 sm:space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-primary/15 text-primary">Featured</Badge>
            <RankingBadge ranking={movie.ranking} />
          </div>

          <h1 className="text-3xl font-black tracking-tight text-balance sm:text-5xl lg:text-6xl">{movie.title}</h1>

          <p className="text-sm text-muted-foreground">
            {movie.genre.map((g) => g.genre_name).join(" • ")}
          </p>

          {movie.admin_review && (
            <blockquote className="line-clamp-3 border-l-2 border-primary/60 pl-4 text-base italic text-foreground/85 sm:line-clamp-none sm:text-lg">
              “{movie.admin_review}”
            </blockquote>
          )}

          <div className="flex gap-3 pt-2">
            <Button size="lg" asChild className="h-11 flex-1 px-4 sm:flex-none sm:px-5">
              <Link to={`/movie/${movie.imdb_id}`}>
                <Play className="fill-current" /> Watch trailer
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-11 flex-1 px-4 sm:flex-none sm:px-5">
              <Link to={`/movie/${movie.imdb_id}`}>
                <Info /> More info
              </Link>
            </Button>
          </div>
        </div>

        <div className="hidden w-56 overflow-hidden rounded-2xl shadow-2xl shadow-black/60 ring-1 ring-white/10 md:block lg:w-64">
          <Poster src={movie.poster_path} alt={`${movie.title} poster`} />
        </div>
      </div>
    </section>
  )
}
