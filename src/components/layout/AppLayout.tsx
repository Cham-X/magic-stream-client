import { Outlet } from "react-router-dom"
import { Footer } from "@/components/layout/Footer"
import { MobileTabBar, Navbar } from "@/components/layout/Navbar"
import { ScrollToTop } from "@/components/layout/ScrollToTop"
import { useAuth } from "@/hooks/useAuth"
import { cn } from "@/lib/utils"

export function AppLayout() {
  const { user } = useAuth()

  return (
    // Leave room at the bottom on phones for the tab bar (signed-in users only).
    <div className={cn("flex min-h-svh flex-col overflow-x-clip bg-hero-glow", user && "pb-[calc(4rem+env(safe-area-inset-bottom))] sm:pb-0")}>
      <ScrollToTop />
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <Outlet />
      </main>
      <Footer />
      <MobileTabBar />
    </div>
  )
}
