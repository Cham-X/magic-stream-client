import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Older versions kept tokens in localStorage. Sessions now live in httpOnly
// cookies, so wipe anything left behind.
try {
  for (const key of ['ms_token', 'ms_refresh_token', 'ms_user']) localStorage.removeItem(key)
} catch {
  /* storage unavailable: nothing to clean */
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
