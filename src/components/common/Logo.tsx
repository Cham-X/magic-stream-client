import { Clapperboard } from "lucide-react"
import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2 font-semibold tracking-tight", className)}>
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30">
        <Clapperboard className="size-4" />
      </span>
      <span className="truncate text-base sm:text-lg">
        Magic<span className="text-primary">Stream</span>
      </span>
    </Link>
  )
}
