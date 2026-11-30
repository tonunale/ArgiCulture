import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Deployed under GitHub Pages as /10/ (Project 6)
export default defineConfig({
  plugins: [react()],
  base: '/10/',
})
