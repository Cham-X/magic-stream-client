import { Logo } from "@/components/common/Logo"

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
        <Logo className="opacity-80" />
        <p className="text-center">Movie reviews ranked by Claude · © {YEAR} MagicStream</p>
      </div>
    </footer>
  )
}
