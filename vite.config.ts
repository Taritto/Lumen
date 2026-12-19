import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/galeria-arquitectonica-demo/',
  plugins: [react()],
});
