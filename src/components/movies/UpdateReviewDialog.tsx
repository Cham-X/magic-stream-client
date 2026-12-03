import { Loader2, Sparkles } from "lucide-react"
import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useUpdateReview } from "@/hooks/queries"
import { getErrorMessage } from "@/lib/api"
import { getRankingStyle } from "@/lib/ranking"
import type { Movie } from "@/types"

export function UpdateReviewDialog({ movie }: { movie: Movie }) {
  const [open, setOpen] = useState(false)
  const [review, setReview] = useState(movie.admin_review)
  const updateReview = useUpdateReview()
  const saving = updateReview.isPending

  const trimmed = review.trim()
  const valid = trimmed.length >= 2 && trimmed.length <= 5000

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!valid) return
    updateReview.mutate(
      { imdbId: movie.imdb_id, review: trimmed },
      {
        onSuccess: (updated) => {
          toast.success("Review updated", {
            description: `Claude ranked it: ${getRankingStyle(updated.ranking).label}`,
          })
          setOpen(false)
        },
        onError: (err) => toast.error("Couldn't update the review", { description: getErrorMessage(err) }),
      },
    )
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (saving) return
        setOpen(next)
        if (next) setReview(movie.admin_review)
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline">
          <Sparkles /> Update review
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <DialogHeader>
            <DialogTitle>Update admin review</DialogTitle>
            <DialogDescription>
              Write your review of <span className="font-medium text-foreground">{movie.title}</span>.
              Claude reads it and picks the matching ranking automatically.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            <Label htmlFor="admin-review">Review</Label>
            <Textarea
              id="admin-review"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              rows={6}
              maxLength={5000}
              placeholder="What did you think of it?"
              disabled={saving}
              autoFocus
            />
            <p className="text-right text-xs text-muted-foreground">{trimmed.length}/5000</p>
          </div>

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" disabled={!valid || saving}>
              {saving ? <Loader2 className="animate-spin" /> : <Sparkles />}
              {saving ? "Ranking with Claude…" : "Save review"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
