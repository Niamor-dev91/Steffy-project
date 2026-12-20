// Point d'entrée i18n : dictionnaires + aides de formatage.
import fr, { type Dict } from './fr';
import { LANGS, LOCALE, DEFAULT_LANG, type Lang } from './config';

// Les dictionnaires traduits sont chargés s'ils existent (repli sur le français sinon).
const mods = import.meta.glob<{ default: Dict }>(['./en.ts', './es.ts', './sw.ts'], { eager: true });
export const DICTS: Record<Lang, Dict> = {
  fr,
  en: mods['./en.ts']?.default ?? fr,
  es: mods['./es.ts']?.default ?? fr,
  sw: mods['./sw.ts']?.default ?? fr,
};

/** Langues réellement disponibles (dictionnaire présent). */
export const AVAILABLE: Lang[] = LANGS.filter((l) => l === DEFAULT_LANG || mods[`./${l}.ts`]);

export const getT = (lang: Lang): Dict => DICTS[lang];

/** Montant en euros formaté selon la langue (espace insécable classique, cf. police Playfair). */
export const money = (n: number, lang: Lang) =>
  new Intl.NumberFormat(LOCALE[lang].intl, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
    .format(n)
    .replace(/[  ]/g, ' ');

/** Note décimale (5,0 / 5.0) selon la langue. */
export const decimal = (n: number, lang: Lang) =>
  new Intl.NumberFormat(LOCALE[lang].intl, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);

export const longDate = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(LOCALE[lang].intl, { day: 'numeric', month: 'long', year: 'numeric' });

/** Langue + dictionnaire de la page en cours (défini par la route dans Astro.locals). */
export function useI18n(astro: { locals: App.Locals }) {
  const lang = astro.locals.lang ?? DEFAULT_LANG;
  return { lang, t: DICTS[lang] };
}

export * from './config';
export type { Dict };
