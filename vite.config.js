import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { handleContactRequest } from './server/contactHandler.js'

function contactApiPlugin() {
  return {
    name: 'apexion-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res) => {
        handleContactRequest(req, res)
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/contact', (req, res) => {
        handleContactRequest(req, res)
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load server-only env vars for local dev/preview middleware without exposing them to client bundles
  const serverEnv = loadEnv(mode, process.cwd(), '')
  for (const [key, value] of Object.entries(serverEnv)) {
    if (!key.startsWith('VITE_') && process.env[key] === undefined) {
      process.env[key] = value
    }
  }

  return {
    plugins: [react(), tailwindcss(), contactApiPlugin()],
  }
})
