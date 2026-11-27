import { defineConfig } from 'vite';

// Deployed to GitHub Pages at https://groovylab.github.io/Present-30/
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/Present-30/' : '/',
  build: { target: 'es2019', sourcemap: false, assetsInlineLimit: 8192 },
  server: { host: true },
}));
