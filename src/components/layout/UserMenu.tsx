import { LogOut, PlusCircle, ShieldCheck, Sparkles } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/hooks/useAuth"
import type { User } from "@/types"

export function UserMenu({ user }: { user: User }) {
  const { logout, isAdmin } = useAuth()
  const navigate = useNavigate()
  const initials = `${user.first_name[0] ?? ""}${user.last_name[0] ?? ""}`.toUpperCase()

  const handleLogout = async () => {
    await logout()
    toast.success("Signed out")
    navigate("/")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-full outline-none ring-offset-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-primary">
        <Avatar className="size-9 ring-2 ring-primary/40">
          <AvatarFallback className="bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-semibold text-white">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="space-y-1 py-2">
          <div className="flex items-center gap-2">
            <span className="truncate font-semibold">
              {user.first_name} {user.last_name}
            </span>
            {isAdmin && (
              <Badge className="bg-primary/15 text-primary">
                <ShieldCheck className="size-3" /> Admin
              </Badge>
            )}
          </div>
          <p className="truncate text-xs font-normal text-muted-foreground">{user.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => navigate("/recommended")}>
          <Sparkles /> For you
        </DropdownMenuItem>
        {isAdmin && (
          <DropdownMenuItem onSelect={() => navigate("/admin/movies/new")}>
            <PlusCircle /> Add movie
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={handleLogout}>
          <LogOut /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
