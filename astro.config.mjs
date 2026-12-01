// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { defaultLang, languages } from './src/i18n/index.ts';

// https://astro.build/config
export default defineConfig({
  // URL pubblico su GitHub Pages
  site: 'https://lorenzodigiand.github.io',

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    // Genera sitemap-index.xml (esclusa la 404) con i collegamenti tra le lingue
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: {
        defaultLocale: defaultLang,
        locales: Object.fromEntries(Object.entries(languages).map(([k, v]) => [k, v.hreflang])),
      },
    }),
  ],
});
