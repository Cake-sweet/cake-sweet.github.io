// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // URL pubblico su GitHub Pages
  site: 'https://lorenzodigiand.github.io',

  vite: {
    plugins: [tailwindcss()],
  },

  // Genera sitemap-index.xml (esclusa la pagina 404)
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
});