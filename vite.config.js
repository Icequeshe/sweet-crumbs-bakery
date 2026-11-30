import { defineConfig } from 'vite'
import react from
'@vitejs/plugin-react'
import tailwindcss fron
'@tailwindcss/vite'

export default defineconfig({
  plugins: [react(), tailwindcss()]
})