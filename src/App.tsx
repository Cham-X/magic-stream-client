import { QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { Loader2 } from "lucide-react"
import { lazy, Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { GuestRoute, ProtectedRoute } from "@/components/auth/ProtectedRoute"
import { AppLayout } from "@/components/layout/AppLayout"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { AuthProvider } from "@/context/AuthProvider"
import { queryClient } from "@/lib/queryClient"

// Each page is downloaded only when it's first visited.
const HomePage = lazy(() => import("@/pages/HomePage"))
const LoginPage = lazy(() => import("@/pages/LoginPage"))
const RegisterPage = lazy(() => import("@/pages/RegisterPage"))
const MovieDetailPage = lazy(() => import("@/pages/MovieDetailPage"))
const RecommendedPage = lazy(() => import("@/pages/RecommendedPage"))
const AddMoviePage = lazy(() => import("@/pages/AddMoviePage"))
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"))

function PageLoader() {
  return (
    <div className="grid min-h-[50svh] place-items-center">
      <Loader2 className="size-6 animate-spin text-primary" />
    </div>
  )
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Full-screen auth pages, only for signed-out visitors */}
            <Route element={<GuestRoute />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            <Route element={<AppLayout />}>
              <Route index element={<HomePage />} />

              {/* Signed-in users */}
              <Route element={<ProtectedRoute />}>
                <Route path="/movie/:imdbId" element={<MovieDetailPage />} />
                <Route path="/recommended" element={<RecommendedPage />} />
              </Route>

              {/* Admins only */}
              <Route element={<ProtectedRoute adminOnly />}>
                <Route path="/admin/movies/new" element={<AddMoviePage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
          </Suspense>
        </BrowserRouter>
        <Toaster theme="dark" position="top-center" richColors />
      </TooltipProvider>
    </AuthProvider>
    {/* Dev-only panel for inspecting the query cache; not included in production builds. */}
    <ReactQueryDevtools buttonPosition="bottom-left" />
    </QueryClientProvider>
  )
}
