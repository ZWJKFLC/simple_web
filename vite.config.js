import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import syncAllJsonPlugin from './js/vite.plugins.sync-alljson.js'

export default defineConfig({
  plugins: [react(), syncAllJsonPlugin()],
  server: {
    port: 10801,
    allowedHosts: true
  }
})
