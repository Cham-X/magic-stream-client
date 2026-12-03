import { Loader2, UserPlus } from "lucide-react"
import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { GenrePicker } from "@/components/movies/GenrePicker"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { useGenres } from "@/hooks/queries"
import { useAuth } from "@/hooks/useAuth"
import { getErrorMessage } from "@/lib/api"
import type { Genre } from "@/types"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function RegisterForm({ onSuccess }: { onSuccess: () => void }) {
  const { register } = useAuth()
  const { data: genres, isPending: genresLoading } = useGenres()

  const [form, setForm] = useState({ first_name: "", last_name: "", email: "", password: "", confirm: "" })
  const [favourites, setFavourites] = useState<Genre[]>([])
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const validate = (): string | null => {
    if (form.first_name.trim().length < 2 || form.last_name.trim().length < 2)
      return "First and last name must be at least 2 characters."
    if (!EMAIL_RE.test(form.email.trim())) return "Please enter a valid email address."
    if (form.password.length < 8 || form.password.length > 72) return "Password must be 8-72 characters."
    if (form.password !== form.confirm) return "Passwords don't match."
    return null
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const problem = validate()
    if (problem) {
      setError(problem)
      return
    }
    setError(null)
    setSubmitting(true)
    try {
      const user = await register({
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        email: form.email.trim(),
        password: form.password,
        favourite_genres: favourites,
      })
      toast.success(`Welcome to MagicStream, ${user.first_name}!`)
      onSuccess()
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't create your account"))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="first_name">First name</Label>
          <Input id="first_name" autoComplete="given-name" value={form.first_name} onChange={update("first_name")} className="h-11" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="last_name">Last name</Label>
          <Input id="last_name" autoComplete="family-name" value={form.last_name} onChange={update("last_name")} className="h-11" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={update("email")} className="h-11" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" autoComplete="new-password" placeholder="8-72 characters" value={form.password} onChange={update("password")} className="h-11" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirm">Confirm password</Label>
          <Input id="confirm" type="password" autoComplete="new-password" value={form.confirm} onChange={update("confirm")} className="h-11" />
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <Label>Favourite genres</Label>
          <p className="text-xs text-muted-foreground">We use these to recommend movies for you.</p>
        </div>
        {genresLoading ? (
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-8 w-20 rounded-full" />
            ))}
          </div>
        ) : (
          <GenrePicker genres={genres ?? []} value={favourites} onChange={setFavourites} disabled={submitting} />
        )}
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" className="h-11 w-full" disabled={submitting}>
        {submitting ? <Loader2 className="animate-spin" /> : <UserPlus />}
        {submitting ? "Creating account…" : "Create account"}
      </Button>
    </form>
  )
}
