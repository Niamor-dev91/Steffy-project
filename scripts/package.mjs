import { execSync } from 'node:child_process';
import { existsSync, rmSync, statSync } from 'node:fs';

const ZIP = 'aixtudio-montage-site.zip';
if (!existsSync('dist/index.html')) {
  console.error('✗ dist/ est incomplet : lancez « npm run build » avant.');
  process.exit(1);
}
if (existsSync(ZIP)) rmSync(ZIP);

try {
  execSync(`tar -a -c -f ../${ZIP} .`, { cwd: 'dist', stdio: 'pipe' });
} catch {
  execSync(`zip -r -q ../${ZIP} .`, { cwd: 'dist', stdio: 'inherit' });
}
const mo = (statSync(ZIP).size / 1024 / 1024).toFixed(1);
console.log(`✓ ${ZIP} créé (${mo} Mo) — archive du build statique.`);
