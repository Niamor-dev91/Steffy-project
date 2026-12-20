import fr, { type Dict } from './fr';
import en from './en';
import es from './es';
import sw from './sw';
import { LANGS, LOCALE, DEFAULT_LANG, type Lang } from './config';

export const DICTS: Record<Lang, Dict> = { fr, en, es, sw };
export const AVAILABLE: Lang[] = [...LANGS];

export const decimal = (n: number, lang: Lang) =>
  new Intl.NumberFormat(LOCALE[lang].intl, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);

export const longDate = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(LOCALE[lang].intl, { day: 'numeric', month: 'long', year: 'numeric' });

export function useI18n(astro: { locals: App.Locals }) {
  const lang = astro.locals.lang ?? DEFAULT_LANG;
  return { lang, t: DICTS[lang] };
}

export * from './config';
export type { Dict };
