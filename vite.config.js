import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { handleAssistantChat } from './server/assistant-chat.js'

const assistantApiPlugin = {
  name: 'lhaira-local-api',
  configureServer(server) {
    server.middlewares.use('/api/chat', (request, response, next) => {
      handleAssistantChat(request, response).catch((error) => {
        console.error('Lhaira local API failed:', error)
        if (response.headersSent) return next(error)
        response.statusCode = 500
        response.setHeader('Content-Type', 'application/json; charset=utf-8')
        response.end(JSON.stringify({ error: 'Lhaira could not respond right now.' }))
      })
    })
  },
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of ['GEMINI_API_KEY', 'GEMINI_MODEL']) {
    if (!process.env[key] && env[key]) process.env[key] = env[key]
  }

  return {
    plugins: [react(), assistantApiPlugin],
  }
})
