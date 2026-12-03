import { Loader2 } from "lucide-react"
import { useState } from "react"
import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth"

interface ProtectedRouteProps {
  /** Also require the ADMIN role. */
  adminOnly?: boolean
}

function SessionLoader() {
  return (
    <div className="grid min-h-[50svh] place-items-center">
      <Loader2 className="size-6 animate-spin text-primary" />
    </div>
  )
}

/**
 * Sends signed-out users to /login (and back afterwards); blocks non-admins
 * from admin pages. This only shapes the UI; the backend enforces access.
 */
export function ProtectedRoute({ adminOnly = false }: ProtectedRouteProps) {
  const { isLoading, isAuthenticated, isAdmin } = useAuth()
  const location = useLocation()

  if (isLoading) return <SessionLoader />
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />
  }
  return <Outlet />
}

/**
 * Keeps already-signed-in users away from the login and register pages.
 * Someone who signs in *on* one of these pages isn't redirected here; the
 * form sends them where they were going (e.g. "For you" after registering).
 */
export function GuestRoute() {
  const { isLoading, isAuthenticated } = useAuth()
  const [arrivedSignedIn, setArrivedSignedIn] = useState<boolean | null>(null)

  if (!isLoading && arrivedSignedIn === null) setArrivedSignedIn(isAuthenticated)

  if (isLoading || arrivedSignedIn === null) return <SessionLoader />
  return arrivedSignedIn ? <Navigate to="/" replace /> : <Outlet />
}
