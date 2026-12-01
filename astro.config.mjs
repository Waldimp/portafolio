import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PENDIENTE: dominio provisional; cambiarlo por el definitivo al desplegar.
export default defineConfig({
  site: 'https://walter-mejia.pages.dev',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es-SV', en: 'en-US' } },
    }),
  ],
  build: { inlineStylesheets: 'always' },   // CSS en línea: sin bloqueo de render por hojas externas
  prefetch: false,
  devToolbar: { enabled: false },
});
