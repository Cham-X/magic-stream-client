import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios"

export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? "/api"

/**
 * Session tokens live only in httpOnly cookies set by the backend. This file
 * never sees them: JavaScript (including any injected script) can't read them.
 */
const DEFAULT_HEADERS = {
  // The backend rejects state-changing requests without this header (CSRF protection).
  "X-Requested-With": "XMLHttpRequest",
}

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // send the auth cookies (needed if the API is on another origin)
  headers: DEFAULT_HEADERS,
  timeout: 30_000,
})

/** Fired when the session can't be refreshed, so the UI can sign the user out. */
export const SESSION_EXPIRED_EVENT = "ms:session-expired"

// Several requests can fail with 401 at once; share a single refresh call between them.
let refreshing: Promise<boolean> | null = null

async function refreshSession(): Promise<boolean> {
  try {
    // The refresh token is sent automatically in its cookie and rotated by the server.
    await axios.post(`${API_BASE_URL}/auth/refresh`, null, {
      withCredentials: true,
      headers: DEFAULT_HEADERS,
    })
    return true
  } catch {
    return false
  }
}

type RetryableConfig = InternalAxiosRequestConfig & { _retried?: boolean }
const NO_RETRY_URLS = ["/auth/login", "/auth/register", "/auth/refresh", "/auth/logout"]

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryableConfig | undefined

    if (
      error.response?.status === 401 &&
      original &&
      !original._retried &&
      !NO_RETRY_URLS.includes(original.url ?? "")
    ) {
      original._retried = true
      refreshing ??= refreshSession().finally(() => {
        refreshing = null
      })

      if (await refreshing) return api(original)

      window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT))
    }

    return Promise.reject(error)
  },
)

/** Turns any API error into a sentence a person can read. */
export function getErrorMessage(err: unknown, fallback = "Something went wrong"): string {
  if (axios.isAxiosError(err)) {
    if (!err.response) return "Can't reach the server. Is the backend running?"
    if (err.response.status === 429) return "Too many attempts. Please wait a minute and try again."
    const data = err.response.data as { error?: string } | undefined
    if (data?.error) return data.error
  }
  return fallback
}

export function isUnauthorized(err: unknown) {
  return axios.isAxiosError(err) && err.response?.status === 401
}
