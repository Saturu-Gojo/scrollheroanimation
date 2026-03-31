import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // Removed the -swc
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})