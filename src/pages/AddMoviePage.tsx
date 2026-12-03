import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { ErrorState } from "@/components/common/ErrorState"
import { PageHeader } from "@/components/common/PageHeader"
import { MovieForm } from "@/components/movies/MovieForm"
import { Skeleton } from "@/components/ui/skeleton"
import { useAddMovie, useGenres, useRankings } from "@/hooks/queries"
import { getErrorMessage } from "@/lib/api"
import type { NewMovieInput } from "@/types"

export default function AddMoviePage() {
  const navigate = useNavigate()
  const genres = useGenres()
  const rankings = useRankings()
  const addMovie = useAddMovie()

  const handleSubmit = (movie: NewMovieInput) => {
    addMovie.mutate(movie, {
      onSuccess: (created) => {
        toast.success(`${created.title} added`)
        navigate(`/movie/${created.imdb_id}`)
      },
      onError: (err) => toast.error("Couldn't add the movie", { description: getErrorMessage(err) }),
    })
  }

  const loading = genres.isPending || rankings.isPending
  const failed = genres.isError || rankings.isError

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Admin" title="Add a movie" description="Add a title to the catalogue with its trailer, genres and ranking." />

      {loading ? (
        <Skeleton className="h-[32rem] rounded-xl" />
      ) : failed || !genres.data || !rankings.data ? (
        <ErrorState
          message={getErrorMessage(genres.error ?? rankings.error, "Couldn't load form options")}
          onRetry={() => {
            void genres.refetch()
            void rankings.refetch()
          }}
        />
      ) : (
        <MovieForm
          genres={genres.data}
          rankings={rankings.data}
          submitting={addMovie.isPending}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  )
}
