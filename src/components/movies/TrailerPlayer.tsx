import { AlertTriangle, ExternalLink, Loader2, Play } from "lucide-react"
import { lazy, Suspense, useState } from "react"

// The player (and YouTube's scripts) only download when someone presses play.
const ReactPlayer = lazy(() => import("react-player"))

interface TrailerPlayerProps {
  youtubeId: string
  title: string
  poster?: string
}

function Spinner() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-black">
      <Loader2 className="size-8 animate-spin text-primary" />
    </div>
  )
}

/**
 * Streams the trailer with react-player. A click-to-play cover is shown first,
 * so nothing from YouTube loads until the viewer wants to watch.
 */
export function TrailerPlayer({ youtubeId, title, poster }: TrailerPlayerProps) {
  const [started, setStarted] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  // youtube-nocookie keeps YouTube from setting tracking cookies until playback.
  const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}`
  const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(youtubeId)}`

  if (failed) {
    return (
      <div className="grid aspect-video place-items-center rounded-2xl bg-card p-6 text-center ring-1 ring-white/10">
        <div className="space-y-3">
          <AlertTriangle className="mx-auto size-8 text-amber-400" />
          <p className="font-medium">This trailer can't be played here.</p>
          <a
            href={watchUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
          >
            Watch it on YouTube <ExternalLink className="size-3.5" />
          </a>
        </div>
      </div>
    )
  }

  if (!started) {
    return (
      <button
        type="button"
        onClick={() => setStarted(true)}
        className="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-black ring-1 ring-white/10"
        aria-label={`Play ${title} trailer`}
      >
        <img
          src={`https://i.ytimg.com/vi/${encodeURIComponent(youtubeId)}/hqdefault.jpg`}
          alt=""
          onError={(e) => {
            if (poster) e.currentTarget.src = poster
          }}
          className="size-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-50"
        />
        <span className="absolute inset-0 grid place-items-center">
          <span className="flex items-center gap-3 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-2xl shadow-primary/40 transition group-hover:scale-105">
            <Play className="size-5 fill-current" />
            Watch trailer
          </span>
        </span>
      </button>
    )
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-black ring-1 ring-white/10">
      <Suspense fallback={<Spinner />}>
        <ReactPlayer
          src={src}
          playing
          controls
          width="100%"
          height="100%"
          title={`${title} trailer`}
          onReady={() => setReady(true)}
          onError={() => setFailed(true)}
          config={{ youtube: { rel: 0, iv_load_policy: 3 } }}
        />
      </Suspense>
      {!ready && <Spinner />}
    </div>
  )
}
