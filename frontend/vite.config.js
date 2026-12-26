import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: {
    // scripts/prerender.mjs reads this to preload each page's own script
    manifest: !isSsrBuild,
    copyPublicDir: !isSsrBuild,
    rollupOptions: isSsrBuild ? {} : {
      output: { manualChunks: { react: ['react', 'react-dom', 'react-router-dom'] } }
    }
  },
  server: {
    port: 5173,
    open: false
  }
}));
