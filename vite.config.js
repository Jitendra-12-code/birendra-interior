
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/birendra-interior/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})