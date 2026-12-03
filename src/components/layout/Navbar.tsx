import { Film, PlusCircle, Sparkles } from "lucide-react"
import { Link, NavLink } from "react-router-dom"
import { Logo } from "@/components/common/Logo"
import { UserMenu } from "@/components/layout/UserMenu"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/useAuth"
import { cn } from "@/lib/utils"

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground",
  )

export function Navbar() {
  const { user, isAdmin } = useAuth()

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="ml-2 flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            <Film className="size-4" />
            <span className="hidden sm:inline">Browse</span>
          </NavLink>
          {user && (
            <NavLink to="/recommended" className={linkClass}>
              <Sparkles className="size-4" />
              <span className="hidden sm:inline">For you</span>
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin/movies/new" className={linkClass}>
              <PlusCircle className="size-4" />
              <span className="hidden sm:inline">Add movie</span>
            </NavLink>
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <UserMenu user={user} />
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link to="/login">Sign in</Link>
              </Button>
              <Button asChild>
                <Link to="/register">Get started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
