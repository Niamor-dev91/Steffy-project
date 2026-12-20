// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aixtudio-montage.fr',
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
        if (item.url === 'https://aixtudio-montage.fr/') item.priority = 1.0;
        else if (/\/(tarifs-et-services|pricing|tarifas|bei|services|servicios|huduma|portfolio|kazi|contact|contacto|mawasiliano|videaste-[a-z-]+|videographer-[a-z-]+|videografa-[a-z-]+|mpiga-video-[a-z-]+)\/$/.test(item.url)) item.priority = 0.8;
        else item.priority = 0.6;
        return item;
      },
    }),
  ],
});
