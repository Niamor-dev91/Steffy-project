// Crée « aixtudio-montage-site.zip » : le contenu de dist/ (fichier caché .htaccess compris),
// prêt à être déposé dans public_html via le Gestionnaire de fichiers d'o2switch.
// Usage : npm run package   (lance la vérification des traductions et le build avant)
import { execSync } from 'node:child_process';
import { existsSync, rmSync, statSync } from 'node:fs';

const ZIP = 'aixtudio-montage-site.zip';
if (!existsSync('dist/index.html') || !existsSync('dist/.htaccess')) {
  console.error('✗ dist/ est incomplet : lancez « npm run build » avant.');
  process.exit(1);
}
if (existsSync(ZIP)) rmSync(ZIP);

// tar (inclus dans Windows 10+ et macOS) sait créer des .zip ; sinon la commande « zip » (Linux)
try {
  execSync(`tar -a -c -f ../${ZIP} .`, { cwd: 'dist', stdio: 'pipe' });
} catch {
  execSync(`zip -r -q ../${ZIP} .`, { cwd: 'dist', stdio: 'inherit' });
}
const mo = (statSync(ZIP).size / 1024 / 1024).toFixed(1);
console.log(`✓ ${ZIP} créé (${mo} Mo) — à extraire dans public_html (voir README § 7).`);
