// Génère les déclinaisons du logo (fond transparent, icône seule, favicons, image OG par défaut).
// Usage : node scripts/brand-assets.mjs
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'src/assets/brand/logo.png';
mkdirSync('public', { recursive: true });

// 1) Supprime le fond blanc (blanc -> transparent, avec anti-crénelage doux)
const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  const min = Math.min(data[i], data[i + 1], data[i + 2]);
  if (min > 235) data[i + 3] = 0;
  else if (min > 200) data[i + 3] = Math.round(((235 - min) / 35) * 255);
}
const transparent = sharp(data, { raw: info });
await transparent.clone().png().toFile('src/assets/brand/logo-transparent.png');

// 2) Icône seule (plante + pellicule)
const mark = await sharp(data, { raw: info })
  .extract({ left: 220, top: 80, width: 650, height: 620 })
  .png().toBuffer();
await sharp(mark).trim().png().toFile('src/assets/brand/mark.png');

// 3) Favicons sur fond aubergine (lisibles en clair comme en sombre)
const bg = { r: 26, g: 14, b: 46, alpha: 1 };
const markTrim = await sharp(mark).trim().toBuffer();
async function icon(size, file, pad = 0.14) {
  const inner = Math.round(size * (1 - pad * 2));
  const m = await sharp(markTrim).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: m, gravity: 'center' }]).png().toFile(file);
}
await icon(512, 'public/icon-512.png');
await icon(192, 'public/icon-192.png');
await icon(180, 'public/apple-touch-icon.png');
await icon(48, 'public/favicon-48.png', 0.08);
await icon(32, 'public/favicon.png', 0.06);

// 4) Image Open Graph par défaut 1200x630
const logoW = await sharp(data, { raw: info }).trim().resize({ height: 470 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: bg } })
  .composite([{ input: logoW, gravity: 'center' }])
  .jpeg({ quality: 86 }).toFile('public/og-default.jpg');
console.log('Brand assets OK');
