import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Dedicated port so this project never collides with another local dev server
// (e.g. a separate site running on 5173). strictPort fails loudly instead of
// silently drifting to another port.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5188,
    strictPort: true,
  },
})
