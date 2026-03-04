import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://baleartrek.test',
        changeOrigin: true,
        secure: false, // si no estás usando HTTPS en local
      },
    },
  },
});