import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Relative base ('./') works simultaneously on GitHub Project Pages (/Portfolio/)
// and custom domains (https://dyradevs.cv/) without rebuilding.
export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  plugins: [react()],
});
