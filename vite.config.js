import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Replace 'kane-portfolio' with your actual GitHub repository name if deploying to GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === 'production' ? './' : '/',
});
