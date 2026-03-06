import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: [
      'melissa-l9hc37qtq9.carro.ts.net',
      '.ts.net'
    ]
  }
})
