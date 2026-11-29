// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Static personal website.
 * `site` is used for canonical URLs, Open Graph tags and the sitemap.
 * Change it when a custom domain is connected — nothing else needs editing.
 */
export default defineConfig({
  site: 'https://khaleelu9.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  build: {
    inlineStylesheets: 'auto',
  },
  devToolbar: {
    enabled: false,
  },
});
