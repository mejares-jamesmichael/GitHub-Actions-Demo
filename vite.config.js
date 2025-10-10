import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
  // Set base to your repository name for GitHub Pages
  // Format: base: '/repository-name/'
  base: '/GitHub-Actions-Demo/',
  build: {
    outDir: 'dist',
  }
})
