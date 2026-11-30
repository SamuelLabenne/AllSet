// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Live at https://allsetpartners.com (public/CNAME holds the same domain). Set CUSTOM_DOMAIN to '' to build
// for the GitHub Pages project address (https://samuellabenne.github.io/AllSet/) instead.
const CUSTOM_DOMAIN = 'allsetpartners.com';

export default defineConfig({
  site: CUSTOM_DOMAIN ? `https://${CUSTOM_DOMAIN}` : 'https://samuellabenne.github.io',
  base: CUSTOM_DOMAIN ? '/' : '/AllSet',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
