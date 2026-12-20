// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = 'https://niamor-dev91.github.io';
const base = '/Steffy-project';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !/\/(merci|thank-you|gracias|asante)\/$/.test(page) && !page.includes('/404'),
      i18n: undefined,
      changefreq: 'monthly',
      serialize(item) {
        if (item.url === `${site}${base}/`) item.priority = 1.0;
        else if (/\/(tarifs-et-services|pricing|tarifas|bei|services|servicios|huduma|portfolio|kazi|contact|contacto|mawasiliano|videaste-[a-z-]+|videographer-[a-z-]+|videografa-[a-z-]+|mpiga-video-[a-z-]+)\/$/.test(item.url)) item.priority = 0.8;
        else item.priority = 0.6;
        return item;
      },
    }),
  ],
});
