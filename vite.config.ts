import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' => caminhos relativos: funciona no GitHub Pages (subpasta)
// e dentro do WebView do Capacitor (Android) sem ajustes.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1500,
  },
  server: { port: 5173 },
});
