import { Compass, Sparkles } from "lucide-react"
import { Link } from "react-router-dom"
import { EmptyState } from "@/components/common/EmptyState"
import { ErrorState } from "@/components/common/ErrorState"
import { PageHeader } from "@/components/common/PageHeader"
import { MovieGrid, MovieGridSkeleton } from "@/components/movies/MovieGrid"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useRecommendedMovies } from "@/hooks/queries"
import { useAuth } from "@/hooks/useAuth"
import { getErrorMessage } from "@/lib/api"

export default function RecommendedPage() {
  const { user } = useAuth()
  const { data, isPending, isError, error, refetch } = useRecommendedMovies()
  const favourites = user?.favourite_genres ?? []

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="For you"
        title={`Picked for ${user?.first_name ?? "you"}`}
        description={
          favourites.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              <span>The best-ranked movies in your favourite genres:</span>
              {favourites.map((g) => (
                <Badge key={g.genre_id} variant="secondary">
                  {g.genre_name}
                </Badge>
              ))}
            </div>
          ) : (
            "Top-ranked movies based on the genres you love."
          )
        }
      />

      {isPending ? (
        <MovieGridSkeleton count={5} />
      ) : isError ? (
        <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
      ) : !data || data.length === 0 ? (
        <EmptyState
          icon={favourites.length === 0 ? Sparkles : Compass}
          title={favourites.length === 0 ? "No favourite genres yet" : "Nothing to recommend yet"}
          description={
            favourites.length === 0
              ? "Your account has no favourite genres, so there's nothing to base picks on."
              : "No movies match your favourite genres yet. Check back when more are added."
          }
          action={
            <Button asChild>
              <Link to="/">Browse all movies</Link>
            </Button>
          }
        />
      ) : (
        <MovieGrid movies={data} />
      )}
    </div>
  )
}
