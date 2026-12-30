// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static output. Vercel auto-detects Astro and serves `dist/` from its CDN —
// no adapter needed until something on this site requires a server.
export default defineConfig({
  site: 'https://prod.overlake-bio.tech',
  trailingSlash: 'never',
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
