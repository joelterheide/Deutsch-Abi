// Setzt eine neue Versionsnummer an alle Skript- und Stil-Verweise (Cache-Sperre).
// Nach jeder inhaltlichen Änderung im Repo-Wurzelverzeichnis ausführen: node _dev/version.mjs
// Sonst können Browser bis zu zehn Minuten alte und neue Dateien mischen (z. B. „Seite nicht gefunden“).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const version = new Date().toISOString().replace(/\D/g, '').slice(0, 12);
const files = ['index.html', 'app.js', ...readdirSync(join(root, 'data')).filter((f) => f.endsWith('.js')).map((f) => `data/${f}`), 'data/werke/index.js'];
let changed = 0;
for (const f of files) {
  const path = join(root, f);
  const before = readFileSync(path, 'utf8');
  const after = before
    .replace(/(from '\.{1,2}\/[^'?]+\.js)(\?v=\w+)?'/g, `$1?v=${version}'`)
    .replace(/((?:src|href)="(?:app\.js|style\.css))(\?v=\w+)?"/g, `$1?v=${version}"`);
  if (after !== before) { writeFileSync(path, after); changed++; }
}
console.log(`Version ${version} in ${changed} Dateien gesetzt.`);
