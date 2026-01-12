
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Permite que process.env.API_KEY sea accesible en el cliente si se define en Vercel
    'process.env': typeof process !== 'undefined' ? process.env : {}
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
