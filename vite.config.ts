import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If deploying to GitHub Pages, set base to your repo name:
// export default defineConfig({ base: '/REPO_NAME/', plugins: [react()] })
export default defineConfig({
  plugins: [react()],
})
