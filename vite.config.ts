import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/BabyScratch/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: ['index.html', 'babyscratch/index.html'],
    },
  },
});
