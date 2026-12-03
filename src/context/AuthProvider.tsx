import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useCallback, useEffect, useMemo, useRef, type ReactNode } from "react"
import { toast } from "sonner"
import { AuthContext, type AuthContextValue } from "@/context/auth-context"
import { SESSION_EXPIRED_EVENT } from "@/lib/api"
import { authService } from "@/services/authService"
import type { RegisterInput, User } from "@/types"

const ME_KEY = ["me"] as const

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()

  // Who is signed in comes from the server (via the httpOnly cookie), never from localStorage.
  const me = useQuery({
    queryKey: ME_KEY,
    queryFn: authService.me,
    staleTime: Infinity,
    retry: false,
  })
  const user = me.data ?? null

  /** Forget the user and every cached response that belonged to them. */
  const resetSession = useCallback(() => {
    queryClient.removeQueries({ predicate: (q) => q.queryKey[0] !== ME_KEY[0] })
    queryClient.setQueryData(ME_KEY, null)
  }, [queryClient])

  // The API layer fires this when the refresh cookie is no longer valid.
  const userRef = useRef<User | null>(user)
  useEffect(() => {
    userRef.current = user
  }, [user])
  useEffect(() => {
    const onExpired = () => {
      const wasSignedIn = userRef.current !== null
      resetSession()
      if (wasSignedIn) toast.info("Your session expired. Please sign in again.")
    }
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired)
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired)
  }, [resetSession])

  const login = useCallback(
    async (email: string, password: string) => {
      const profile = await authService.login(email, password)
      queryClient.setQueryData(ME_KEY, profile)
      return profile
    },
    [queryClient],
  )

  const register = useCallback(
    async (input: RegisterInput) => {
      await authService.register(input)
      return login(input.email, input.password)
    },
    [login],
  )

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } catch {
      // Even if the server call fails, the user is signed out locally.
    }
    resetSession()
  }, [resetSession])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading: me.isPending,
      isAuthenticated: user !== null,
      isAdmin: user?.role === "ADMIN",
      login,
      register,
      logout,
    }),
    [user, me.isPending, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
