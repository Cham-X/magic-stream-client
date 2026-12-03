import { Film } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface PosterProps {
  src: string
  alt: string
  className?: string
}

/** Movie poster with a graceful placeholder when the image is missing or fails. */
export function Poster({ src, alt, className }: PosterProps) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        className={cn(
          "grid aspect-[2/3] place-items-center bg-gradient-to-br from-muted to-card text-muted-foreground",
          className,
        )}
      >
        <Film className="size-10 opacity-50" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn("aspect-[2/3] w-full object-cover", className)}
    />
  )
}
