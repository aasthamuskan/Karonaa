import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // proxy API calls to the Express backend so we don't hit CORS in dev
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});
