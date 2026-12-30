import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative asset paths, so the build works from any folder (e.g. GitHub Pages).
  base: './',
  plugins: [react()],
})
