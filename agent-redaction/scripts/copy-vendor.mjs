// Copie dans agent-redaction/vendor/ les bibliothèques déjà vendorisées à la racine du dépôt
// (Tailwind, Font Awesome, docx). Évite de les dupliquer dans git.
import { mkdir, copyFile } from 'node:fs/promises';
await mkdir('vendor', { recursive: true });
for (const f of ['tailwindcss-play.js', 'fontawesome-6.0.0-all.min.js', 'docx-9.0.2.umd.js', 'fflate.min.js']) {
  await copyFile('../vendor/' + f, 'vendor/' + f);
}
console.log('vendor/ prêt');
