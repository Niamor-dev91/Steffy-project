import { withBase } from '../lib/url';

export const LANGS = ['fr', 'en', 'es', 'sw'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'fr';

export const LOCALE: Record<Lang, { html: string; og: string; intl: string; name: string; short: string }> = {
  fr: { html: 'fr', og: 'fr_FR', intl: 'fr-FR', name: 'Français', short: 'FR' },
  en: { html: 'en', og: 'en_GB', intl: 'en-GB', name: 'English', short: 'EN' },
  es: { html: 'es', og: 'es_ES', intl: 'es-ES', name: 'Español', short: 'ES' },
  sw: { html: 'sw', og: 'sw_TZ', intl: 'sw-TZ', name: 'Kiswahili', short: 'SW' },
};

export const SLUGS = {
  home: { fr: '', en: '', es: '', sw: '' },
  services: { fr: 'services', en: 'services', es: 'servicios', sw: 'huduma' },
  portfolio: { fr: 'portfolio', en: 'portfolio', es: 'portfolio', sw: 'kazi' },
  about: { fr: 'a-propos', en: 'about', es: 'sobre-mi', sw: 'kuhusu' },
  contact: { fr: 'contact', en: 'contact', es: 'contacto', sw: 'mawasiliano' },
  legal: { fr: 'mentions-legales', en: 'legal-notice', es: 'aviso-legal', sw: 'taarifa-za-kisheria' },
  privacy: { fr: 'politique-de-confidentialite', en: 'privacy-policy', es: 'politica-de-privacidad', sw: 'sera-ya-faragha' },
} as const satisfies Record<string, Record<Lang, string>>;

export const CATEGORY_SEGMENT: Record<Lang, string> = { fr: 'categorie', en: 'category', es: 'categoria', sw: 'aina' };

export type StaticKey = keyof typeof SLUGS;
export type RouteKey = StaticKey | 'project' | 'category';

const prefix = (lang: Lang) => (lang === DEFAULT_LANG ? '' : `/${lang}`);
const clean = (parts: string[]) => parts.filter(Boolean).join('/');

export function href(lang: Lang, key: RouteKey, param?: string, hash?: string): string {
  let path: string;
  switch (key) {
    case 'project': path = clean([SLUGS.portfolio[lang], param!]); break;
    case 'category': path = clean([SLUGS.portfolio[lang], CATEGORY_SEGMENT[lang], param!]); break;
    default: path = SLUGS[key][lang];
  }
  const url = withBase(`${prefix(lang)}/${path}${path ? '/' : ''}`.replace(/\/+/g, '/'));
  return hash ? `${url}#${hash}` : url;
}

export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
