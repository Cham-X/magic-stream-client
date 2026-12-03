import type { ReactNode } from "react"
import { Logo } from "@/components/common/Logo"
import { Poster } from "@/components/movies/Poster"
import { useMovies } from "@/hooks/queries"

interface AuthLayoutProps {
  title: string
  description: string
  children: ReactNode
  footer?: ReactNode
}

/** Split screen: a poster wall on the left, the form on the right. */
export function AuthLayout({ title, description, children, footer }: AuthLayoutProps) {
  const { data: movies } = useMovies()
  const posters = (movies ?? []).slice(0, 12)

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden border-r border-white/5 bg-card lg:block">
        <div className="absolute inset-0 grid -rotate-6 scale-125 grid-cols-4 gap-3 p-6 opacity-60">
          {posters.map((m) => (
            <Poster key={m.imdb_id} src={m.poster_path} alt="" className="rounded-lg" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="relative flex h-full flex-col justify-between p-10">
          <Logo />
          <div className="max-w-md space-y-3">
            <h2 className="text-4xl font-bold tracking-tight">Your next favourite film is waiting.</h2>
            <p className="text-muted-foreground">
              Browse trailers, read honest reviews, and get picks tailored to the genres you love.
            </p>
          </div>
        </div>
      </aside>

      <main className="flex flex-col items-center justify-center bg-hero-glow px-4 py-12 sm:px-8">
        <div className="w-full max-w-md space-y-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>
          {children}
          {footer && <div className="text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </main>
    </div>
  )
}
