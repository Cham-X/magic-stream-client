import { ArrowLeft, ExternalLink, Quote } from "lucide-react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { ErrorState } from "@/components/common/ErrorState"
import { Poster } from "@/components/movies/Poster"
import { RankingBadge } from "@/components/movies/RankingBadge"
import { TrailerPlayer } from "@/components/movies/TrailerPlayer"
import { UpdateReviewDialog } from "@/components/movies/UpdateReviewDialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useMovie } from "@/hooks/queries"
import { useAuth } from "@/hooks/useAuth"
import { getErrorMessage } from "@/lib/api"

export default function MovieDetailPage() {
  const { imdbId = "" } = useParams()
  const navigate = useNavigate()
  const { isAdmin } = useAuth()
  const { data: movie, isPending, isError, error, refetch } = useMovie(imdbId)

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => navigate(-1)} className="-ml-2">
        <ArrowLeft /> Back
      </Button>

      {isPending ? (
        <div className="grid gap-8 md:grid-cols-[280px_1fr]">
          <Skeleton className="aspect-[2/3] rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="aspect-video rounded-2xl" />
          </div>
        </div>
      ) : isError || !movie ? (
        <ErrorState message={getErrorMessage(error, "Movie not found")} onRetry={() => void refetch()} />
      ) : (
        <article className="relative isolate">
          <img
            src={movie.poster_path}
            alt=""
            aria-hidden
            className="absolute inset-x-0 -top-24 -z-10 h-[28rem] w-full object-cover opacity-20 blur-3xl"
          />

          <div className="grid gap-6 sm:gap-8 md:grid-cols-[280px_1fr] lg:gap-12">
            <div className="mx-auto w-44 space-y-4 sm:w-56 md:mx-0 md:w-full">
              <div className="overflow-hidden rounded-2xl shadow-2xl shadow-black/60 ring-1 ring-white/10">
                <Poster src={movie.poster_path} alt={`${movie.title} poster`} />
              </div>
              <Button variant="outline" className="w-full" asChild>
                <a href={`https://www.imdb.com/title/${movie.imdb_id}/`} target="_blank" rel="noreferrer">
                  View on IMDb <ExternalLink />
                </a>
              </Button>
            </div>

            <div className="min-w-0 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <RankingBadge ranking={movie.ranking} className="text-sm" />
                  {movie.genre.map((g) => (
                    <Badge key={g.genre_id} variant="secondary">
                      {g.genre_name}
                    </Badge>
                  ))}
                </div>
                <h1 className="text-3xl font-black tracking-tight text-balance sm:text-5xl">{movie.title}</h1>
                <p className="font-mono text-xs text-muted-foreground">{movie.imdb_id}</p>
              </div>

              <TrailerPlayer youtubeId={movie.youtube_id} title={movie.title} poster={movie.poster_path} />

              <Card className="bg-card/60 backdrop-blur">
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="flex items-center gap-2 font-semibold">
                      <Quote className="size-4 text-primary" /> Admin review
                    </h2>
                    {isAdmin && <UpdateReviewDialog movie={movie} />}
                  </div>
                  {movie.admin_review ? (
                    <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">{movie.admin_review}</p>
                  ) : (
                    <p className="text-muted-foreground">No review yet.</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </article>
      )}

      {isError && (
        <Button variant="link" asChild className="px-0">
          <Link to="/">Back to all movies</Link>
        </Button>
      )}
    </div>
  )
}
