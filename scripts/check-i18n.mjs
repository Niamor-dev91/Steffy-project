// Vérifie que chaque dictionnaire (en, es, sw) a exactement la même structure que fr.ts :
// mêmes clés, mêmes longueurs de listes, mêmes {variables}, aucune valeur vide inattendue.
// Usage : node scripts/check-i18n.mjs [en es sw]
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
async function load(lang) {
  const r = await build({ entryPoints: [path.join(root, 'src/i18n', `${lang}.ts`)], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' });
  const code = r.outputFiles[0].text;
  return (await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'))).default;
}
const vars = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');

function compare(a, b, p, errs) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b)) return errs.push(`${p}: liste attendue`);
    if (a.length !== b.length) errs.push(`${p}: ${a.length} éléments attendus, ${b.length} trouvés`);
    a.forEach((v, i) => b[i] !== undefined && compare(v, b[i], `${p}[${i}]`, errs));
  } else if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object') return errs.push(`${p}: objet attendu`);
    for (const k of Object.keys(a)) {
      if (!(k in b)) errs.push(`${p}.${k}: clé manquante`);
      else compare(a[k], b[k], `${p}.${k}`, errs);
    }
    for (const k of Object.keys(b)) if (!(k in a)) errs.push(`${p}.${k}: clé en trop`);
  } else if (typeof a === 'string') {
    if (typeof b !== 'string') return errs.push(`${p}: texte attendu`);
    if (a !== '' && b.trim() === '') errs.push(`${p}: valeur vide`);
    if (vars(a) !== vars(b)) errs.push(`${p}: variables {${vars(a)}} ≠ {${vars(b)}}`);
  }
}

const fr = await load('fr');
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ['en', 'es', 'sw'];
let total = 0;
for (const lang of langs) {
  let d;
  try { d = await load(lang); } catch (e) { console.log(`✗ ${lang}: impossible à charger — ${e.message}`); total++; continue; }
  const errs = [];
  compare(fr, d, lang, errs);
  total += errs.length;
  console.log(errs.length ? `✗ ${lang}: ${errs.length} problème(s)\n  ` + errs.slice(0, 40).join('\n  ') : `✓ ${lang}: structure identique à fr`);
}
process.exit(total ? 1 : 0);
