import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // three.js is intentionally split into a lazy, cached chunk for the hero effect.
    chunkSizeWarningLimit: 600,
  },
});
