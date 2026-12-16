import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Defaults to '/' for custom domains (dyradevs.cv) or user pages.
// Override via VITE_BASE_PATH=/repo-name/ if deploying to a project subpath.
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
});
