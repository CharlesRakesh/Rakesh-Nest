import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "/Rakesh-Nest",
  plugins: [react()],
  optimizeDeps: {
    include: ['react-slick'],
  },
})
