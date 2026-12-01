// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // URL pubblico su GitHub Pages
  site: 'https://lorenzodigiand.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});
