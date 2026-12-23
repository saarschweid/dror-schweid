// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// While the site lives on GitHub Pages it is served from
// https://saarschweid.github.io/dror-schweid/ . When a custom domain is bought,
// set SITE_URL to it (e.g. https://drorschweid.com) and BASE_PATH to "/".
const site = process.env.SITE_URL || 'https://saarschweid.github.io';
const base = process.env.BASE_PATH || '/dror-schweid';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  // Video thumbnails are downloaded at build time and served from this site,
  // so visitors make no request to YouTube until they press play.
  image: { domains: ['i.ytimg.com'] },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', he: 'he' } },
    }),
  ],
});
