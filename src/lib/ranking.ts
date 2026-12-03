import type { Ranking } from "@/types"

interface RankingStyle {
  label: string
  className: string
}

const STYLES: Record<string, RankingStyle> = {
  excellent: { label: "Excellent", className: "bg-emerald-500/15 text-emerald-300 ring-emerald-400/30" },
  good: { label: "Good", className: "bg-sky-500/15 text-sky-300 ring-sky-400/30" },
  okay: { label: "Okay", className: "bg-amber-500/15 text-amber-300 ring-amber-400/30" },
  bad: { label: "Bad", className: "bg-orange-500/15 text-orange-300 ring-orange-400/30" },
  terrible: { label: "Terrible", className: "bg-rose-500/15 text-rose-300 ring-rose-400/30" },
}

const NOT_RANKED: RankingStyle = {
  label: "Not ranked",
  className: "bg-zinc-500/15 text-zinc-300 ring-zinc-400/30",
}

/** Colour and label for a ranking. Names are trimmed because some stored names have stray whitespace. */
export function getRankingStyle(ranking?: Ranking): RankingStyle {
  const key = ranking?.ranking_name?.trim().toLowerCase() ?? ""
  return STYLES[key] ?? NOT_RANKED
}

/** Lower ranking_value is better; Not_Ranked (999) sorts last. */
export function compareByRanking(a: { ranking: Ranking }, b: { ranking: Ranking }) {
  return (a.ranking?.ranking_value ?? 999) - (b.ranking?.ranking_value ?? 999)
}
