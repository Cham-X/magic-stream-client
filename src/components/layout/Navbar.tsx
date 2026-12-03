import { Film, PlusCircle, Sparkles, type LucideIcon } from "lucide-react"
import { Link, NavLink } from "react-router-dom"
import { Logo } from "@/components/common/Logo"
import { UserMenu } from "@/components/layout/UserMenu"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/useAuth"
import { cn } from "@/lib/utils"

interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

/** The main sections, filtered by who is signed in. */
function useNavItems(): NavItem[] {
  const { user, isAdmin } = useAuth()
  const items: NavItem[] = [{ to: "/", label: "Browse", icon: Film, end: true }]
  if (user) items.push({ to: "/recommended", label: "For you", icon: Sparkles })
  if (isAdmin) items.push({ to: "/admin/movies/new", label: "Add movie", icon: PlusCircle })
  return items
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors",
    isActive ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground",
  )

export function Navbar() {
  const { user } = useAuth()
  const items = useNavItems()

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-background/70 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-4 sm:h-16 sm:gap-4 sm:px-6 lg:px-8">
        <Logo className="min-w-0" />

        {/* Tablet and up: links in the header. Phones use the bottom tab bar instead. */}
        <nav aria-label="Main" className="ml-2 hidden items-center gap-1 sm:flex">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass}>
              <Icon className="size-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          {user ? (
            <UserMenu user={user} />
          ) : (
            <>
              <Button variant="ghost" size="sm" className="sm:h-9 sm:px-4" asChild>
                <Link to="/login">Sign in</Link>
              </Button>
              <Button size="sm" className="sm:h-9 sm:px-4" asChild>
                <Link to="/register">
                  <span className="sm:hidden">Sign up</span>
                  <span className="hidden sm:inline">Get started</span>
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

/**
 * Phone-only bottom tab bar with labelled sections, shown to signed-in users
 * (signed-out visitors only have Browse, which the logo already links to).
 */
export function MobileTabBar() {
  const { user } = useAuth()
  const items = useNavItems()
  if (!user) return null

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl sm:hidden"
    >
      <div className="flex h-16">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors",
                isActive ? "text-primary" : "text-muted-foreground active:text-foreground",
              )
            }
          >
            <Icon className="size-5" />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
