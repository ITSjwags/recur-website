import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://recur.fit',
  output: 'static',
  trailingSlash: 'always',
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
    // Astro builds for esnext, which drops CSS prefixes Safari 16-17 still
    // needs (backdrop-filter). Vite's own preset keeps them, and Vite updates it.
    build: { target: 'baseline-widely-available' },
  },
});
