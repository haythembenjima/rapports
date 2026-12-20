// Prépare www/ pour l'APK : la page, les bibliothèques, et le script des plugins natifs.
import { rm, mkdir, copyFile, cp, readFile, writeFile } from 'node:fs/promises';
await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });
await cp('vendor', 'www/vendor', { recursive: true });
let html = await readFile('index.html', 'utf8');
html = html.replace('</head>', '    <script src="native-entry.js"></script>\n</head>');
await writeFile('www/index.html', html);
console.log('www/ prêt');
