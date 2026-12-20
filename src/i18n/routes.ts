// Table de toutes les pages du site, dans toutes les langues disponibles.
import { SLUGS, href, type Lang, type RouteKey, type StaticKey } from './config';
import { AVAILABLE } from './index';
import { PROJECTS, CATEGORY_KEYS } from '../data/projects';
import { CITIES } from '../data/cities';
import { baseUrl } from '../lib/url';

export type Route = {
  lang: Lang;
  key: RouteKey;
  param?: string;
  slug: string | undefined; // paramètre [...slug] d'Astro
  alternates: Record<Lang, string>;
};

const STATIC_KEYS = Object.keys(SLUGS) as StaticKey[];

function alternates(key: RouteKey, param?: string) {
  return Object.fromEntries(AVAILABLE.map((l) => [l, href(l, key, param)])) as Record<Lang, string>;
}

export function getRoutes(): Route[] {
  const defs: { key: RouteKey; param?: string }[] = [
    ...STATIC_KEYS.map((key) => ({ key })),
    ...PROJECTS.map((p) => ({ key: 'project' as const, param: p.slug })),
    ...CATEGORY_KEYS.map((c) => ({ key: 'category' as const, param: c })),
    ...CITIES.map((c) => ({ key: 'city' as const, param: c.slug })),
  ];
  return AVAILABLE.flatMap((lang) =>
    defs.map((d) => {
      const url = href(lang, d.key, d.param);
      const slug = url.slice(baseUrl.length).replace(/^\/|\/$/g, '') || undefined;
      return { lang, key: d.key, param: d.param, slug, alternates: alternates(d.key, d.param) };
    }),
  );
}
