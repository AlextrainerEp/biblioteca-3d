import { defineConfig } from 'vite'

export default defineConfig({
  // Rutas relativas: funciona en la raíz de un dominio o en una carpeta.
  base: './',
  publicDir: 'public',
  build: { chunkSizeWarningLimit: 800 },
})
