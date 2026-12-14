import { defineConfig } from 'astro/config';
const pages = new URL(process.env.PAGES_URL || 'https://afetteknolojileri.com/');
export default defineConfig({
  vite: { build: { assetsInlineLimit: 0 } },
  site: pages.origin,
  base: pages.pathname,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never' },
});
