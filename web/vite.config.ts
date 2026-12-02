import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const API_ALVO = process.env.VITE_API_URL ?? 'http://localhost:3000';

// O front roda em 5173 e repassa o que interessa para a API em 3000:
// o contrato (/v1/...) e os arquivos estáticos (banners, posters, vídeos).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/v1': { target: API_ALVO, changeOrigin: true },
      '/banners': { target: API_ALVO, changeOrigin: true },
      '/posters': { target: API_ALVO, changeOrigin: true },
      '/videos': { target: API_ALVO, changeOrigin: true },
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
