import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Project site path on GitHub Pages.
export default defineConfig({
  base: '/saas-landing-react-tailwind/',
  plugins: [react(), tailwindcss()],
})
