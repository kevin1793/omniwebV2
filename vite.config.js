import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: '/', // Ensures absolute paths for your main website
  build: {
    outDir: 'dist',
    emptyOutDir: true, // Cleans the folder before building
  }
})
