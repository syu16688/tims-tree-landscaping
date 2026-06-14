import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves at /<repo>/ — set base so assets resolve under the subpath.
export default defineConfig({
  base: '/tims-tree-landscaping/',
  plugins: [react(), tailwindcss()],
})
