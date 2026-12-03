import { Loader2, Save } from "lucide-react"
import { useState, type FormEvent } from "react"
import { GenrePicker } from "@/components/movies/GenrePicker"
import { Poster } from "@/components/movies/Poster"
import { RankingBadge } from "@/components/movies/RankingBadge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { Genre, NewMovieInput, Ranking } from "@/types"

interface MovieFormProps {
  genres: Genre[]
  rankings: Ranking[]
  submitting: boolean
  onSubmit: (movie: NewMovieInput) => void
}

const EMPTY = { imdb_id: "", title: "", poster_path: "", youtube_id: "", admin_review: "" }

/** Pulls the video id out of a full YouTube link, or returns the input unchanged. */
function toYouTubeId(value: string) {
  const match = value.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)
  return match ? match[1] : value.trim()
}

export function MovieForm({ genres, rankings, submitting, onSubmit }: MovieFormProps) {
  const [fields, setFields] = useState(EMPTY)
  const [selectedGenres, setSelectedGenres] = useState<Genre[]>([])
  const [rankingValue, setRankingValue] = useState<string>("")
  const [error, setError] = useState<string | null>(null)

  const ranking = rankings.find((r) => String(r.ranking_value) === rankingValue)

  const update =
    (field: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFields((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^tt\d{5,}$/.test(fields.imdb_id.trim())) return setError("IMDb ID should look like tt1234567.")
    if (fields.title.trim().length < 2) return setError("Title must be at least 2 characters.")
    if (!/^https?:\/\//.test(fields.poster_path.trim())) return setError("Poster must be a full image URL.")
    if (!fields.youtube_id.trim()) return setError("Add the trailer's YouTube ID or link.")
    if (selectedGenres.length === 0) return setError("Pick at least one genre.")
    if (!ranking) return setError("Choose a ranking.")
    setError(null)

    onSubmit({
      imdb_id: fields.imdb_id.trim(),
      title: fields.title.trim(),
      poster_path: fields.poster_path.trim(),
      youtube_id: toYouTubeId(fields.youtube_id),
      admin_review: fields.admin_review.trim(),
      genre: selectedGenres,
      ranking: { ranking_value: ranking.ranking_value, ranking_name: ranking.ranking_name.trim() },
    })
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1fr_320px]" noValidate>
      <Card>
        <CardHeader>
          <CardTitle>Movie details</CardTitle>
          <CardDescription>Everything here is shown on the movie's page.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="imdb_id">IMDb ID</Label>
              <Input id="imdb_id" placeholder="tt7131622" value={fields.imdb_id} onChange={update("imdb_id")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" placeholder="Once Upon a Time in Hollywood" value={fields.title} onChange={update("title")} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="poster_path">Poster URL</Label>
            <Input id="poster_path" placeholder="https://image.tmdb.org/t/p/w300/…" value={fields.poster_path} onChange={update("poster_path")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="youtube_id">YouTube trailer</Label>
            <Input id="youtube_id" placeholder="ELeMaP8EPAA or a full YouTube link" value={fields.youtube_id} onChange={update("youtube_id")} />
          </div>

          <div className="space-y-3">
            <Label>Genres</Label>
            <GenrePicker genres={genres} value={selectedGenres} onChange={setSelectedGenres} disabled={submitting} />
          </div>

          <div className="space-y-2">
            <Label>Ranking</Label>
            <Select value={rankingValue} onValueChange={setRankingValue}>
              <SelectTrigger className="w-full sm:w-64">
                <SelectValue placeholder="Choose a ranking" />
              </SelectTrigger>
              <SelectContent>
                {rankings.map((r) => (
                  <SelectItem key={r.ranking_value} value={String(r.ranking_value)}>
                    {r.ranking_name.trim().replace("_", " ")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="admin_review">Admin review (optional)</Label>
            <Textarea id="admin_review" rows={4} placeholder="Your take on the movie" value={fields.admin_review} onChange={update("admin_review")} />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" className="h-11 w-full sm:w-auto sm:px-6" disabled={submitting}>
            {submitting ? <Loader2 className="animate-spin" /> : <Save />}
            {submitting ? "Saving…" : "Add movie"}
          </Button>
        </CardContent>
      </Card>

      <Card className="h-fit lg:sticky lg:top-24">
        <CardHeader>
          <CardTitle>Preview</CardTitle>
          <CardDescription>How the card will look.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="overflow-hidden rounded-xl ring-1 ring-white/10">
            <Poster src={fields.poster_path.trim()} alt="Poster preview" />
          </div>
          <div className="space-y-2">
            <p className="font-semibold">{fields.title || "Movie title"}</p>
            <p className="text-xs text-muted-foreground">
              {selectedGenres.map((g) => g.genre_name).join(" • ") || "Genres"}
            </p>
            <RankingBadge ranking={ranking} />
          </div>
        </CardContent>
      </Card>
    </form>
  )
}
