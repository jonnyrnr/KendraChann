import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Static build for GitHub Pages. No API key is baked in: AI features read a visitor-supplied
// key at runtime (public/byok.js + lib/gemini.ts) and fall back to demo output.
// The demo admin login is only enabled for local builds that set ADMIN_EMAIL/ADMIN_PASSWORD.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    base: './',
    server: { port: 3000, host: '0.0.0.0' },
    plugins: [react()],
    define: {
      'process.env.ADMIN_EMAIL': JSON.stringify(env.ADMIN_EMAIL || ''),
      'process.env.ADMIN_PASSWORD': JSON.stringify(env.ADMIN_PASSWORD || ''),
    },
    resolve: { alias: { '@': path.resolve(__dirname, '.') } },
  };
});
