import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite' // <-- Import ini
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // <-- Pasang di sini
  ],
})