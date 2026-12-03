import { useEffect } from "react"
import { useLocation } from "react-router-dom"

/** Scrolls back to the top whenever the page changes. */
export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}
