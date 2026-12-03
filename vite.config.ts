import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/**
 * Adds a Content-Security-Policy to the production build. It limits where
 * scripts, images, frames and API calls may come from, so an injected script
 * can't load more code or send data elsewhere. Left out in dev, where Vite
 * needs inline scripts for hot reload.
 */
function contentSecurityPolicy(apiBase: string): Plugin {
  const apiOrigin = /^https?:\/\//.test(apiBase) ? new URL(apiBase).origin : ''
  const policy = [
    "default-src 'self'",
    "script-src 'self' https://www.youtube.com", // react-player loads YouTube's iframe API
    "style-src 'self' 'unsafe-inline'", // UI components set inline styles
    "img-src 'self' https: data:", // posters can come from any https host
    "font-src 'self'",
    `connect-src 'self' ${apiOrigin}`.trim(),
    'frame-src https://www.youtube-nocookie.com https://www.youtube.com',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ')

  return {
    name: 'magicstream-csp',
    apply: 'build',
    transformIndexHtml: () => [
      { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: policy }, injectTo: 'head-prepend' },
      { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head-prepend' },
    ],
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // Where the Go backend runs during development.
  const backend = env.BACKEND_URL || 'http://localhost:8080'

  return {
    plugins: [react(), tailwindcss(), contentSecurityPolicy(env.VITE_API_BASE_URL || '/api')],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
    server: {
      // The app calls /api/...; Vite forwards it to the backend, so the
      // browser never makes a cross-origin request and CORS can't block it.
      proxy: {
        '/api': {
          target: backend,
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/api/, ''),
          // The backend scopes the refresh cookie to /auth; in the browser that path is /api/auth.
          cookiePathRewrite: { '/auth': '/api/auth' },
        },
      },
    },
  }
})
