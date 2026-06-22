import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'  // ← Tailwind v4 Vite plugin

// Vite configuration:
// - react() enables JSX and Fast Refresh for React components
// - tailwindcss() integrates Tailwind CSS v4 directly into the Vite build pipeline
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
