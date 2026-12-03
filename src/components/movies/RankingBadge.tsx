import { Star } from "lucide-react"
import { getRankingStyle } from "@/lib/ranking"
import { cn } from "@/lib/utils"
import type { Ranking } from "@/types"

interface RankingBadgeProps {
  ranking?: Ranking
  className?: string
}

export function RankingBadge({ ranking, className }: RankingBadgeProps) {
  const style = getRankingStyle(ranking)
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset backdrop-blur",
        style.className,
        className,
      )}
    >
      <Star className="size-3 fill-current" />
      {style.label}
    </span>
  )
}
