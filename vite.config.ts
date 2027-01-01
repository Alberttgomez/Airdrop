import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (
            id.includes('src/data/sampleAirdrops') ||
            id.includes('src/data/cryptoRankAirdrops')
          ) {
            return 'data-airdrops';
          }
          if (
            id.includes('src/data/january2027News') ||
            id.includes('src/data/ethereumNews') ||
            id.includes('src/data/defiNews') ||
            id.includes('src/data/securityNews') ||
            id.includes('src/data/blockchainTechNews') ||
            id.includes('src/data/fundingNews')
          ) {
            return 'data-news';
          }
          return undefined;
        },
      },
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8787',
        changeOrigin: true,
      },
    },
  },
});
