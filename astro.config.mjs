// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Only configure `site` and emit sitemap URLs when a real production domain is supplied.
// Never publish fabricated canonical or sitemap URLs before the domain is purchased.
const rawSiteUrl = (process.env.PUBLIC_SITE_URL || '').trim().replace(/\/$/, '');
const hasProductionDomain = /^https?:\/\/[^/\s]+/i.test(rawSiteUrl);

export default defineConfig({
  ...(hasProductionDomain ? { site: rawSiteUrl } : {}),
  output: 'static',
  trailingSlash: 'always',
  integrations: hasProductionDomain
    ? [
        sitemap({
          filter: (page) => !page.includes('/admin/') && !page.endsWith('/hi/'),
          i18n: {
            defaultLocale: 'hi',
            locales: {
              hi: 'hi-IN',
              en: 'en-IN',
            },
          },
        }),
      ]
    : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
