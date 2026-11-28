import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    port: 3000
  },
  assetsInclude: ["**/*.JPG"],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion', 'react-scroll-parallax'],
          pdf: ['react-pdf']
        }
      }
    }
  },
  plugins: [react()],
})
